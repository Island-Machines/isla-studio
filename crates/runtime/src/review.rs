//! Inspector for administrator-provided, read-only engineering records.
//! An exact match is evidence for review only. It grants no capability.
use island_link::{
    now, read_limited,
    wire::{EngineeringReview, ReviewStatus},
};
use std::path::Path;

fn readable(s: &str) -> bool {
    !s.trim().is_empty() && s.len() <= 192 && !s.chars().any(char::is_control)
}

pub fn check(
    dir: &Path,
    digest: &str,
    device: &str,
    profile: &str,
    revision: &str,
) -> ReviewStatus {
    let checked_ms = now();
    let status = |s: &str, record| ReviewStatus {
        state: s.into(),
        checked_ms,
        record,
    };
    let path = dir.join(format!("{digest}.json"));
    match path.symlink_metadata() {
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return status("missing", None),
        Ok(m) if m.is_file() => {}
        _ => return status("invalid", None),
    }
    let Some(record) = read_limited(&path, 16384)
        .ok()
        .and_then(|b| serde_json::from_slice::<EngineeringReview>(&b).ok())
    else {
        return status("invalid", None);
    };
    if record.schema != 1
        || record.reviewed_ms == 0
        || record.reviewed_ms > checked_ms
        || record.expires_ms <= record.reviewed_ms
        || !matches!(
            record.decision.as_str(),
            "approved" | "declined" | "withdrawn"
        )
        || [&record.reviewer, &record.calibration, &record.reference]
            .iter()
            .any(|v| !readable(v))
    {
        return status("invalid", None);
    }
    if record.digest != digest
        || record.device_id != device
        || record.profile != profile
        || record.revision != revision
        || record.runtime != env!("CARGO_PKG_VERSION")
    {
        return status("mismatch", None);
    }
    if record.expires_ms <= checked_ms {
        return status("expired", Some(record));
    }
    let decision = record.decision.clone();
    status(&decision, Some(record))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_current_exact_review_records_are_shown() -> anyhow::Result<()> {
        let dir = tempfile::tempdir()?;
        let hash = island_link::digest(b"test version");
        let path = dir.path().join(format!("{hash}.json"));
        let current = || check(dir.path(), &hash, "device", "luma-1", "1.0.0");
        assert_eq!(current().state, "missing");
        std::fs::write(&path, b"{}")?;
        assert_eq!(current().state, "invalid");
        let mut r = EngineeringReview {
            schema: 1,
            digest: hash.clone(),
            device_id: "another-device".into(),
            profile: "luma-1".into(),
            revision: "1.0.0".into(),
            runtime: env!("CARGO_PKG_VERSION").into(),
            calibration: "test calibration".into(),
            reference: "test report".into(),
            reviewer: "fixture".into(),
            reviewed_ms: now() - 10000,
            expires_ms: now() + 60000,
            decision: "approved".into(),
        };
        let save =
            |r: &EngineeringReview| std::fs::write(&path, serde_json::to_vec(r).unwrap()).unwrap();
        save(&r);
        assert_eq!(current().state, "mismatch");
        assert!(current().record.is_none());
        r.device_id = "device".into();
        save(&r);
        assert_eq!(current().state, "approved");
        r.decision = "withdrawn".into();
        save(&r);
        assert_eq!(current().state, "withdrawn");
        r.decision = "approved".into();
        r.expires_ms = now() - 1;
        save(&r);
        assert_eq!(current().state, "expired");
        r.digest = island_link::digest(b"changed");
        save(&r);
        assert_eq!(current().state, "mismatch");
        Ok(())
    }
}
