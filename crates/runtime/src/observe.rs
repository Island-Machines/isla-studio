//! Only the separately validated, local feedback bridge may populate this file.
//! We never read a simulator, a desired position or an inferred battery percentage.
use anyhow::{Result, ensure};
use island_link::{
    now, read_limited,
    wire::{DeviceInfo, NetworkInterface, SensorFrame, Temperature},
};
use std::{collections::HashSet, fs, path::Path};

pub const MAX_AGE_MS: u64 = 600;
pub fn feedback(path: &Path) -> Result<Option<SensorFrame>> {
    if !path.try_exists()? {
        return Ok(None);
    }
    let meta = fs::symlink_metadata(path)?;
    ensure!(meta.is_file(), "Expected a regular feedback file");
    let f: SensorFrame = serde_json::from_slice(&read_limited(path, 131072)?)?;
    let time = now();
    ensure!(
        f.timestamp_ms > 0 && f.timestamp_ms <= time && time - f.timestamp_ms <= MAX_AGE_MS,
        "Stale feedback"
    );
    ensure!(f.joints.len() <= 512, "Too many joints");
    let mut names = HashSet::new();
    for j in &f.joints {
        island_link::label(&j.name)?;
        ensure!(names.insert(&j.name), "Repeated joint");
        ensure!(
            j.fault.as_ref().is_none_or(|v| v.len() <= 256),
            "Fault text too long"
        );
        ensure!(
            j.position_rad.is_none_or(|p| p.abs() < 1e5),
            "Invalid angular position"
        );
    }
    if !f.base_wxyz.is_empty() {
        ensure!(
            f.base_wxyz.len() == 4
                && (f.base_wxyz.iter().map(|v| v * v).sum::<f64>() - 1.0).abs() < 0.015,
            "Invalid orientation"
        );
    }
    if let Some(b) = f.battery_pct {
        ensure!((0.0..=100.).contains(&b), "Invalid battery reading")
    }
    ensure!(
        f.program_running == Some(true)
            || (f.program.is_none() && f.digest.is_none() && f.program_started_ms.is_none()),
        "A program identity needs explicit running status"
    );
    ensure!(
        f.program_started_ms
            .is_none_or(|s| s > 0 && s <= f.timestamp_ms),
        "Invalid reported program start time"
    );
    ensure!(
        !f.joints.is_empty()
            || !f.base_wxyz.is_empty()
            || f.battery_pct.is_some()
            || f.voltage_v.is_some()
            || f.program_running.is_some()
            || f.program.is_some()
            || f.digest.is_some(),
        "Empty feedback"
    );
    if let Some(v) = &f.program {
        island_link::label(v)?
    }
    if let Some(hash) = &f.digest {
        ensure!(island_link::valid_digest(hash), "Invalid active version")
    }
    Ok(Some(f))
}

fn text(path: &str) -> Option<String> {
    fs::read_to_string(path)
        .ok()
        .map(|t| t.trim_matches(['\0', '\n', ' ']).to_owned())
        .filter(|s| !s.is_empty())
}
fn cpu() -> Option<(u64, u64)> {
    let data = text("/proc/stat")?;
    let cpu = data
        .lines()
        .next()?
        .split_whitespace()
        .skip(1)
        .take(8)
        .map(str::parse::<u64>)
        .collect::<Result<Vec<_>, _>>()
        .ok()?;
    Some((cpu.iter().sum(), cpu.get(3)? + cpu.get(4)?))
}
/// Resolve dynamic hwmon indices. A missing counter is never reported as zero.
fn platform(sys: &Path, info: &mut DeviceInfo) {
    let value =
        |path: std::path::PathBuf| fs::read_to_string(path).ok().map(|v| v.trim().to_owned());
    for e in fs::read_dir(sys.join("class/net"))
        .into_iter()
        .flatten()
        .flatten()
        .take(64)
    {
        let name = e.file_name().to_string_lossy().into_owned();
        if name == "lo" {
            continue;
        }
        let base = e.path();
        let counter = |k: &str| value(base.join("statistics").join(k))?.parse::<u64>().ok();
        info.interfaces.push(NetworkInterface {
            name,
            state: value(base.join("operstate")).unwrap_or_else(|| "unknown".into()),
            received: counter("rx_bytes"),
            sent: counter("tx_bytes"),
            receive_errors: counter("rx_errors"),
            send_errors: counter("tx_errors"),
            wireless: base.join("wireless").exists() || base.join("phy80211").exists(),
        })
    }
    info.interfaces.sort_by(|a, b| a.name.cmp(&b.name));
    for e in fs::read_dir(sys.join("class/thermal"))
        .into_iter()
        .flatten()
        .flatten()
    {
        if !e.file_name().to_string_lossy().starts_with("thermal_zone") {
            continue;
        }
        let path = e.path();
        if let Some(name) = value(path.join("type"))
            && let Some(raw) = value(path.join("temp")).and_then(|v| v.parse::<f32>().ok())
        {
            let celsius = raw * 0.001;
            if (-60.0..=150.0).contains(&celsius) {
                let kind = name.to_ascii_lowercase();
                if kind.contains("cpu") || kind.contains("pkg_temp") {
                    info.temp_c = Some(info.temp_c.map_or(celsius, |prev| prev.max(celsius)));
                }
                info.temperatures.push(Temperature { name, celsius });
                if info.temperatures.len() >= 64 {
                    break;
                }
            }
        }
    }
    info.temperatures.sort_by(|a, b| a.name.cmp(&b.name));
    // Only use an explicitly named module input rail, never an inferred pack reading.
    let monitors = sys.join("bus/i2c/drivers/ina3221/1-0040/hwmon");
    for e in fs::read_dir(monitors).into_iter().flatten().flatten() {
        for n in 1..=3 {
            if value(e.path().join(format!("in{n}_label"))).as_deref() != Some("VDD_IN") {
                continue;
            }
            let read = |p: &str| {
                value(e.path().join(format!("{p}{n}_input")))?
                    .parse::<i32>()
                    .ok()
                    .map(|v| v as f32 / 1000.)
            };
            info.module_input_v = read("in");
            info.module_input_a = read("curr");
            info.module_power_w = info
                .module_input_v
                .zip(info.module_input_a)
                .map(|(v, a)| v * a);
            return;
        }
    }
}

pub async fn resources(root: &Path, info: &mut DeviceInfo) {
    let before = cpu();
    info.kernel = text("/proc/sys/kernel/osrelease").unwrap_or_default();
    info.jetson_release = text("/etc/nv_tegra_release")
        .and_then(|v| v.lines().next().map(|s| s.chars().take(128).collect()));
    platform(Path::new("/sys"), info);
    info.reported_ms = now();
    info.os = text("/etc/os-release")
        .and_then(|s| {
            s.lines().find_map(|l| {
                l.strip_prefix("PRETTY_NAME=")
                    .map(|x| x.trim_matches('"').to_owned())
            })
        })
        .unwrap_or_else(|| std::env::consts::OS.into());
    info.hardware = text("/proc/device-tree/model")
        .or_else(|| text("/sys/class/dmi/id/product_name"))
        .unwrap_or_else(|| "Unknown model".into());
    info.arch = std::env::consts::ARCH.into();
    info.uptime_s = text("/proc/uptime")
        .and_then(|s| s.split('.').next()?.parse().ok())
        .unwrap_or_default();
    if let Some(mem) = text("/proc/meminfo") {
        let bytes = |prefix: &str| {
            mem.lines()
                .find(|l| l.starts_with(prefix))
                .and_then(|l| l.split_whitespace().nth(1)?.parse::<u64>().ok())
                .unwrap_or_default()
                * 1024
        };
        info.memory_total = bytes("MemTotal:");
        info.memory_used = info.memory_total.saturating_sub(bytes("MemAvailable:"));
    }
    info.disk_free = fs2::available_space(root).unwrap_or_default();
    info.disk_total = fs2::total_space(root).unwrap_or_default();
    // Jetson exports GPU load in per mille. Unsupported machines return None.
    info.gpu_pct = [
        "/sys/devices/platform/bus@0/17000000.gpu/load",
        "/sys/devices/platform/17000000.ga10b/load",
        "/sys/devices/gpu.0/load",
    ]
    .iter()
    .find_map(|p| {
        text(p)?
            .parse::<f32>()
            .ok()
            .filter(|v| (0.0..=1000.).contains(v))
            .map(|v| v / 10.0)
    });
    tokio::time::sleep(std::time::Duration::from_millis(100)).await;
    if let (Some((a, i)), Some((b, j))) = (before, cpu())
        && b > a
    {
        info.cpu_pct =
            Some(100. * (1. - j.saturating_sub(i) as f32 / (b - a) as f32).clamp(0., 1.));
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn host_counters_use_units_and_skip_unknown_fields() -> Result<()> {
        let dir = tempfile::tempdir()?;
        let root = dir.path();
        let rail = root.join("bus/i2c/drivers/ina3221/1-0040/hwmon/hwmon23");
        let net = root.join("class/net/test0/statistics");
        let thermal = root.join("class/thermal/thermal_zone11");
        for p in [&rail, &net, &thermal] {
            fs::create_dir_all(p)?
        }
        fs::write(net.join("rx_bytes"), "323")?;
        fs::write(rail.join("in1_input"), "12000")?;
        fs::write(rail.join("curr1_input"), "700")?;
        fs::write(thermal.join("type"), "cpu-thermal")?;
        fs::write(thermal.join("temp"), "53100")?;
        let mut info = DeviceInfo::default();
        platform(root, &mut info);
        assert_eq!(info.interfaces[0].sent, None);
        assert_eq!(info.interfaces[0].received, Some(323));
        assert_eq!(info.module_power_w, None);
        assert!((info.temp_c.unwrap() - 53.1).abs() < 0.01);
        fs::write(rail.join("in1_label"), "VDD_IN\n")?;
        let mut info = DeviceInfo::default();
        platform(root, &mut info);
        assert!((info.module_power_w.unwrap() - 8.4).abs() < 0.01);
        Ok(())
    }

    #[test]
    fn rejects_stale_invalid_or_commanded_data() {
        let tmp = tempfile::tempdir().unwrap();
        let path = tmp.path().join("feedback.json");
        assert!(feedback(&path).unwrap().is_none());
        for ext in [
            r#""joints":[{"name":"knee","target":1}]"#,
            r#""base_wxyz":[0,0,0,0]"#,
            r#""battery_pct":105"#,
            r#""joints":[{"name":"knee"},{"name":"knee"}]"#,
        ] {
            fs::write(&path, format!(r#"{{"timestamp_ms":{}, {ext}}}"#, now())).unwrap();
            assert!(feedback(&path).is_err());
        }
        fs::write(&path, r#"{"timestamp_ms":1}"#).unwrap();
        assert!(feedback(&path).is_err());
    }
}
