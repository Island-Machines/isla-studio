//! Shared data contracts. Bundles contain plain UTF-8 source and policy data.
//! The receiver never extracts or runs files from an upload.
use anyhow::{Context, Result, bail, ensure};
use base64::{Engine, engine::general_purpose::URL_SAFE_NO_PAD as B64};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeMap,
    io::Write,
    path::Path,
    time::{Duration, SystemTime, UNIX_EPOCH},
};
use tonic::transport::{Certificate, Channel, ClientTlsConfig, Endpoint};

pub mod wire {
    tonic::include_proto!("island.v1");
}
pub const MAX_BUNDLE: usize = 8 * 1024 * 1024;
pub const MAX_TEXT: usize = 1024 * 1024;
pub const MAX_RPC: usize = MAX_BUNDLE + 65536;
pub const HOST_NAME: &str = "island-runtime.local";

pub fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis() as u64
}
pub fn digest(data: &[u8]) -> String {
    format!("{:x}", Sha256::digest(data))
}
pub fn valid_digest(s: &str) -> bool {
    s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit())
}
pub fn label(s: &str) -> Result<()> {
    ensure!(
        !s.is_empty()
            && s.len() <= 96
            && s == s.trim()
            && !s.starts_with('.')
            && !s.ends_with('.')
            && !s
                .chars()
                .any(|ch| ch.is_control() || r#"\/<>:"|?*"#.contains(ch)),
        "Choose a short name without slashes or special characters."
    );
    let base = s.split('.').next().unwrap().to_ascii_uppercase();
    ensure!(
        !matches!(base.as_str(), "CON" | "PRN" | "AUX" | "NUL")
            && !(base.len() == 4
                && (base.starts_with("COM") || base.starts_with("LPT"))
                && base.as_bytes()[3].is_ascii_digit()),
        "Reserved file name"
    );
    Ok(())
}
pub fn source_path(s: &str) -> Result<()> {
    ensure!(s.len() <= 220 && s.split('/').count() <= 8, "Path too long");
    for p in s.split('/') {
        label(p)?;
        ensure!(
            !matches!(
                p.to_ascii_lowercase().as_str(),
                "node_modules" | "target" | "build" | "artifacts" | "__pycache__"
            ),
            "Reserved source directory"
        );
    }
    ensure!(
        !s.contains("__pycache__") && !s.eq_ignore_ascii_case("island.json"),
        "Reserved project path"
    );
    ensure!(
        [
            "py", "toml", "xml", "yaml", "yml", "md", "txt", "json", "csv", "rs", "cpp", "h", "c",
            "hpp", "urdf", "ini", "js", "ts"
        ]
        .contains(&s.rsplit('.').next().unwrap_or_default()),
        "Choose a source, configuration or data file extension"
    );
    Ok(())
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
#[serde(deny_unknown_fields)]
pub struct Snapshot {
    pub schema: u32,
    pub name: String,
    pub version: u32,
    pub profile: String,
    pub revision: String,
    pub created_ms: u64,
    pub entry: String,
    pub files: BTreeMap<String, String>,
}
#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(deny_unknown_fields)]
pub struct Bundle {
    pub snapshot: Snapshot,
    pub digest: String,
}
impl Bundle {
    pub fn new(snapshot: Snapshot) -> Result<Self> {
        let digest = digest(&serde_json::to_vec(&snapshot)?);
        let b = Self { snapshot, digest };
        b.verify()?;
        Ok(b)
    }
    pub fn verify(&self) -> Result<()> {
        let s = &self.snapshot;
        ensure!(
            s.schema == 1 && s.version > 0 && (1..=256).contains(&s.files.len()),
            "Unknown or empty program format"
        );
        label(&s.name)?;
        label(&s.profile)?;
        label(&s.revision)?;
        ensure!(
            s.files.contains_key(&s.entry) && s.entry.ends_with(".py"),
            "Choose a Python entry file in the project"
        );
        let mut names = std::collections::BTreeSet::new();
        for (name, contents) in &s.files {
            source_path(name)?;
            ensure!(
                names.insert(name.to_lowercase()),
                "Names must also be unique on case-insensitive systems"
            );
            ensure!(
                contents.len() <= MAX_TEXT && !contents.contains('\0'),
                "Invalid source file {name}"
            );
        }
        ensure!(
            self.digest == digest(&serde_json::to_vec(s)?),
            "Program integrity check failed"
        );
        ensure!(
            serde_json::to_vec(self)?.len() <= MAX_BUNDLE,
            "Package exceeds 8 MiB"
        );
        Ok(())
    }
    pub fn decode(bytes: &[u8]) -> Result<Self> {
        ensure!(bytes.len() <= MAX_BUNDLE, "Program too large");
        let b: Self = serde_json::from_slice(bytes)?;
        b.verify()?;
        Ok(b)
    }
    pub fn record(&self, stored_ms: u64, size: u64) -> wire::Record {
        let s = &self.snapshot;
        wire::Record {
            name: s.name.clone(),
            version: s.version,
            profile: s.profile.clone(),
            revision: s.revision.clone(),
            digest: self.digest.clone(),
            stored_ms,
            size,
        }
    }
}
pub fn read_limited(path: &Path, limit: usize) -> Result<Vec<u8>> {
    use std::io::Read;
    let f =
        std::fs::File::open(path).with_context(|| format!("Could not read {}", path.display()))?;
    ensure!(f.metadata()?.is_file(), "Expected a regular file");
    let mut buf = vec![];
    f.take(limit as u64 + 1).read_to_end(&mut buf)?;
    ensure!(buf.len() <= limit, "File is larger than allowed");
    Ok(buf)
}
pub fn atomic(path: &Path, bytes: &[u8], replace: bool) -> Result<()> {
    let parent = path.parent().context("No parent directory")?;
    let mut staging = tempfile::NamedTempFile::new_in(parent)?;
    staging.write_all(bytes)?;
    staging.as_file().sync_all()?;
    if replace {
        staging.persist(path)?;
    } else {
        staging.persist_noclobber(path)?;
    }
    Ok(())
}

#[derive(Serialize, Deserialize, Clone)]
#[serde(deny_unknown_fields)]
pub struct Pairing {
    pub endpoint: String,
    pub cert: String,
    pub token: String,
}
impl Pairing {
    pub fn encode(&self) -> Result<String> {
        Ok(format!("island1.{}", B64.encode(serde_json::to_vec(self)?)))
    }
    pub fn parse(value: &str) -> Result<Self> {
        ensure!(value.len() < 8192, "Pairing code is too long");
        let bytes = B64.decode(
            value
                .trim()
                .strip_prefix("island1.")
                .context("Expected an island1 pairing code")?,
        )?;
        let p: Self = serde_json::from_slice(&bytes)?;
        if p.endpoint.parse::<std::net::SocketAddr>().is_err()
            || p.token.len() != 43
            || !p.cert.contains("BEGIN CERTIFICATE")
        {
            bail!("Pairing details are incomplete");
        }
        Ok(p)
    }
    pub async fn connect(&self) -> Result<Channel> {
        let tls = ClientTlsConfig::new()
            .domain_name(HOST_NAME)
            .ca_certificate(Certificate::from_pem(&self.cert));
        Ok(Endpoint::from_shared(format!("https://{}", self.endpoint))?
            .tls_config(tls)?
            .connect_timeout(Duration::from_secs(4))
            .tcp_nodelay(true)
            .connect()
            .await?)
    }
    pub fn request<T>(&self, body: T) -> tonic::Request<T> {
        let mut request = tonic::Request::new(body);
        if let Ok(s) = self.token.parse() {
            request.metadata_mut().insert("x-island-key", s);
        }
        request
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn rejects_unsafe_names() {
        for x in [
            "../a.py",
            "a/.ssh/config.py",
            "/abs.py",
            "A:\\evil.py",
            "x//file.py",
            "NUL.py",
            "build/ignored.py",
            "x/a.exe",
            "island.json",
            "foo/.. /c.py",
        ] {
            assert!(source_path(x).is_err(), "{x}");
        }
        source_path("control/subroutine.py").unwrap();
    }
    #[test]
    fn validates_snapshot() {
        let mut b = Bundle::new(Snapshot {
            schema: 1,
            version: 1,
            name: "reach".into(),
            profile: "luma-1".into(),
            revision: "1.0".into(),
            created_ms: now(),
            entry: "run.py".into(),
            files: BTreeMap::from([("run.py".into(), "x=1".into())]),
        })
        .unwrap();
        assert!(Bundle::decode(&serde_json::to_vec(&b).unwrap()).is_ok());
        b.snapshot.files.insert("run.py".into(), "x=2".into());
        assert!(b.verify().is_err());
    }
}
