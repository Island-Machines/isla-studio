use anyhow::Result;
use island_link::{
    Bundle, Pairing, Snapshot, atomic, now, wire::device_client::DeviceClient, wire::*,
};
use island_runtime::{Credentials, serve};
use std::{collections::BTreeMap, time::Duration};
use tokio::net::TcpListener;
use tonic::Code;

#[tokio::test]
async fn authenticated_inventory_and_feedback_survive_restart() -> Result<()> {
    let dir = tempfile::tempdir()?;
    let root = dir.path();
    let ident = Credentials::init(root, "luma-1", "1.0.0")?;
    let socket = TcpListener::bind("127.0.0.1:0").await?;
    let pair = Pairing::parse(&ident.pair(socket.local_addr()?)?.encode()?)?;
    let server = tokio::spawn(serve(root.to_owned(), ident, socket));
    let mut client = DeviceClient::new(pair.connect().await?);
    assert_eq!(
        client.inspect(Empty {}).await.unwrap_err().code(),
        Code::Unauthenticated
    );
    let original = client.inspect(pair.request(Empty {})).await?.into_inner();
    assert_eq!(original.profile, "luma-1");
    assert!(
        client
            .inventory(pair.request(Empty {}))
            .await?
            .into_inner()
            .items
            .is_empty()
    );
    let mut stream = client.watch(pair.request(Empty {})).await?.into_inner();
    let first = stream.message().await?.unwrap();
    assert!(first.frame.is_none());
    let path = root.join("feedback.json");
    let test_packet = SensorFrame {
        timestamp_ms: now(),
        joints: vec![Actuator {
            name: "left".into(),
            position_rad: Some(0.75),
            online: Some(true),
            ..Default::default()
        }],
        ..Default::default()
    };
    atomic(&path, &serde_json::to_vec(&test_packet)?, false)?;
    let mut found = false;
    for _ in 0..5 {
        if let Some(f) = stream.message().await?.unwrap().frame {
            assert_eq!(f, test_packet);
            found = true;
            break;
        }
    }
    assert!(found);
    atomic(&path, br#"{"timestamp_ms":1}"#, true)?;
    assert!(stream.message().await?.unwrap().frame.is_none());
    std::fs::remove_file(path)?;
    let mut snap = Snapshot {
        schema: 1,
        name: "test storage".into(),
        version: 1,
        profile: "mismatch".into(),
        revision: "1.0.0".into(),
        entry: "main.py".into(),
        created_ms: now(),
        files: BTreeMap::from([("main.py".into(), "raise SystemExit".into())]),
    };
    let upload = |s| -> Result<_> {
        Ok(pair.request(Upload {
            package: serde_json::to_vec(&Bundle::new(s)?)?,
        }))
    };
    assert_eq!(
        client
            .store(upload(snap.clone())?)
            .await
            .unwrap_err()
            .code(),
        Code::FailedPrecondition
    );
    snap.profile = original.profile;
    let record = client.store(upload(snap.clone())?).await?.into_inner();
    assert_eq!(
        client
            .store(upload(snap.clone())?)
            .await?
            .into_inner()
            .digest,
        record.digest
    );
    snap.files.insert("main.py".into(), "print('new')".into());
    assert_eq!(
        client.store(upload(snap)?).await.unwrap_err().code(),
        Code::AlreadyExists
    );
    assert!(!root.join("main.py").exists());
    client
        .rename(pair.request(Label {
            name: "Local test".into(),
        }))
        .await?;
    drop(stream);
    drop(client);
    server.abort();
    tokio::time::sleep(Duration::from_millis(20)).await;
    let socket = TcpListener::bind("127.0.0.1:0").await?;
    let pair = Pairing {
        endpoint: socket.local_addr()?.to_string(),
        ..pair
    };
    let server = tokio::spawn(serve(root.to_owned(), Credentials::read(root)?, socket));
    let mut client = DeviceClient::new(pair.connect().await?);
    let info = client.inspect(pair.request(Empty {})).await?.into_inner();
    assert_eq!(info.id, original.id);
    assert_eq!(info.name, "Local test");
    let items = client
        .inventory(pair.request(Empty {}))
        .await?
        .into_inner()
        .items;
    assert_eq!(items.len(), 1);
    assert_eq!(items[0].digest, record.digest);
    let bytes = client
        .fetch(pair.request(Selection {
            digest: record.digest.clone(),
        }))
        .await?
        .into_inner()
        .package;
    assert_eq!(Bundle::decode(&bytes)?.digest, record.digest);
    for report in [
        r#""program_running":true"#,
        r#""battery_pct":80"#,
        r#""program_running":false,"program":"conflict""#,
    ] {
        atomic(
            &root.join("feedback.json"),
            format!(r#"{{"timestamp_ms":{}, {report}}}"#, now()).as_bytes(),
            true,
        )?;
        let result = client
            .remove(pair.request(Selection {
                digest: record.digest.clone(),
            }))
            .await;
        assert_eq!(result.unwrap_err().code(), Code::FailedPrecondition);
    }
    atomic(
        &root.join("feedback.json"),
        format!(r#"{{"timestamp_ms":{},"program_running":false}}"#, now()).as_bytes(),
        true,
    )?;
    client
        .remove(pair.request(Selection {
            digest: record.digest,
        }))
        .await?;
    assert!(
        client
            .inventory(pair.request(Empty {}))
            .await?
            .into_inner()
            .items
            .is_empty()
    );
    server.abort();
    Ok(())
}

#[test]
fn upgrade_keeps_the_identity_and_takes_the_new_revision() -> anyhow::Result<()> {
    let root = tempfile::tempdir()?;
    let stored = || -> anyhow::Result<serde_json::Value> {
        Ok(serde_json::from_slice(&std::fs::read(
            root.path().join("identity.json"),
        )?)?)
    };
    Credentials::init(root.path(), "luma-1", "1.0.0")?;
    let mut old = stored()?;
    Credentials::init(root.path(), "luma-1", "1.1.0")?;
    old["revision"] = "1.1.0".into();
    assert_eq!(stored()?, old);
    // A different robot never takes over an existing identity.
    Credentials::init(root.path(), "other", "2.0.0")?;
    assert_eq!(stored()?, old);
    Ok(())
}
