//! Runs one named movement of the robot's own `movement` package. Nothing else can be started from here.
use anyhow::{Context, Result, bail, ensure};
use island_link::wire::Order;
use std::{path::PathBuf, process::Stdio, time::Duration};
use tokio::{process::Command, sync::Mutex, time::timeout};

pub struct Motion {
    folder: PathBuf,
    busy: Mutex<()>,
}
/// The same limits as `movement/walk.py`, checked here before anything is started.
fn check(order: &Order) -> Result<()> {
    let n = &order.numbers;
    ensure!(n.iter().all(|v| v.is_finite()), "Use ordinary numbers");
    match order.name.as_str() {
        "stand" | "left" | "right" | "halt" | "sit" | "stop" => {
            ensure!(n.is_empty(), "{} takes no numbers", order.name)
        }
        "walk" => ensure!(
            n.len() == 3
                && (0.0..=0.30).contains(&n[0])
                && n[1] > 0.0
                && n[1] <= 30.0
                && n[2].abs() <= 0.40,
            "Walk up to 0.3 m/s, 30 s and 0.4 rad/s"
        ),
        _ => bail!("Unknown movement"),
    }
    Ok(())
}
impl Motion {
    pub fn new(folder: PathBuf) -> Result<Self> {
        ensure!(
            folder.is_absolute() && folder.join("movement/__main__.py").is_file(),
            "No movement package in {}",
            folder.display()
        );
        Ok(Self {
            folder,
            busy: Mutex::default(),
        })
    }
    pub async fn run(&self, order: &Order) -> Result<String> {
        check(order)?;
        // Ending a movement never waits for another order to finish.
        let _turn = if matches!(order.name.as_str(), "stop" | "halt" | "sit") {
            None
        } else {
            Some(
                self.busy
                    .try_lock()
                    .context("The robot is still answering the last order")?,
            )
        };
        let output = timeout(
            Duration::from_secs(10),
            Command::new("python3")
                .args(["-m", "movement", &order.name])
                .args(order.numbers.iter().map(f64::to_string))
                .current_dir(&self.folder)
                .stdin(Stdio::null())
                .output(),
        )
        .await
        .context("The robot did not answer in time")??;
        let text = [&output.stdout[..], &output.stderr[..]].concat();
        let text = String::from_utf8_lossy(&text);
        let last = text.trim().lines().last().unwrap_or("").chars().take(300);
        let message: String = last.collect();
        ensure!(output.status.success(), "{} refused: {message}", order.name);
        Ok(message)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[tokio::test]
    async fn only_named_movements_within_limits_reach_the_robot() {
        let dir = tempfile::tempdir().unwrap();
        assert!(Motion::new(dir.path().into()).is_err());
        std::fs::create_dir(dir.path().join("movement")).unwrap();
        // A stand-in for the robot: it only writes down what it was told.
        std::fs::write(
            dir.path().join("movement/__main__.py"),
            "import sys\nopen('orders','a').write(' '.join(sys.argv[1:])+'\\n')\nprint('ok')\nsys.exit(sys.argv[1]=='sit')\n",
        )
        .unwrap();
        let m = Motion::new(dir.path().into()).unwrap();
        let go = |name: &str, numbers: Vec<f64>| Order {
            name: name.into(),
            numbers,
        };
        assert_eq!(m.run(&go("stand", vec![])).await.unwrap(), "ok");
        m.run(&go("walk", vec![0.25, 5.5, -0.2])).await.unwrap();
        assert!(m.run(&go("sit", vec![])).await.is_err());
        for bad in [
            go("walk", vec![0.5, 5., 0.]),
            go("walk", vec![0.2, f64::NAN, 0.]),
            go("walk", vec![]),
            go("stand", vec![1.]),
            go("look", vec![]),
            go("--help", vec![]),
        ] {
            assert!(m.run(&bad).await.is_err());
        }
        let _held = m.busy.lock().await;
        assert!(m.run(&go("stand", vec![])).await.is_err());
        m.run(&go("stop", vec![])).await.unwrap();
        assert_eq!(
            std::fs::read_to_string(dir.path().join("orders")).unwrap(),
            "stand\nwalk 0.25 5.5 -0.2\nsit\nstop\n"
        );
    }
}
