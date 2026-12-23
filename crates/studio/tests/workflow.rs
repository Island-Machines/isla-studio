use anyhow::Result;
use island_core::Core;
use serde_json::{Value, json};
use std::{path::PathBuf, sync::Arc, time::Duration};
use tokio::sync::mpsc;
fn root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .unwrap()
}
macro_rules! req {
    ($app:expr,$name:expr,$value:tt) => {
        $app.call($name.into(), json!($value)).await
    };
}
async fn next(rx: &mut mpsc::UnboundedReceiver<Value>, kind: &str) -> Result<Value> {
    Ok(tokio::time::timeout(Duration::from_secs(18), async {
        loop {
            let v = rx.recv().await.unwrap();
            let data = &v["data"];
            if data["kind"] == kind {
                return data.clone();
            }
            if data["kind"] == "log" {
                eprintln!("{data}")
            }
            if data["kind"] == "finished" {
                panic!("Early job completion: {data}")
            }
        }
    })
    .await?)
}
#[tokio::test]
async fn projects_are_portable_and_sources_are_isolated() -> Result<()> {
    let h = tempfile::tempdir()?;
    let app = Core::new(h.path().to_owned(), root(), Arc::new(|_| {}))?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let first = req!(app, "data", {})?;
    assert_eq!(first["rig"]["joints"].as_array().unwrap().len(), 21);
    assert_eq!(
        app.scene("luma-1")?.len(),
        first["rig"]["bytes"].as_u64().unwrap() as usize
    );
    let name = "controller.py";
    let old = first["files"][name].clone();
    assert!(req!(app,"save",{"name":"../x.py","content":"escape"}).is_err());
    assert!(req!(app,"save",{"name":name,"content":"loss","original":"bad"}).is_err());
    let v1 = req!(app,"version",{"name":"Test","entry":name})?;
    req!(app,"save",{"name":name,"content":"if :","original":old})?;
    assert!(req!(app,"version",{"name":"Test","entry":name}).is_err());
    req!(app,"save",{"name":name,"content":"pass","original":"if :"})?;
    let v2 = req!(app,"version",{"name":"Test","entry":name})?;
    assert_eq!(v2["version"], 2);
    let digest = &v1["digest"];
    assert_eq!(
        req!(app,"package",{"digest":digest})?["snapshot"]["files"][name],
        old
    );
    let path = h.path().join("saved.islandpkg");
    req!(app,"export",{"path":path,"digest":digest})?;
    assert!(req!(app,"export",{"path":path,"digest":digest}).is_err());
    let copy = req!(app,"restore",{"digest":digest,"name":"Copy"})?;
    assert_eq!(copy["files"][name], old);
    assert_eq!(copy["trusted"], false);
    assert!(req!(app,"start",{"sim":true}).is_err());
    let other = tempfile::tempdir()?;
    let new = Core::new(other.path().to_owned(), root(), Arc::new(|_| {}))?;
    let import = req!(new,"import",{"path":path})?;
    assert_eq!(import["digest"], *digest);
    Ok(())
}

#[tokio::test]
async fn real_physics_training_and_evaluation() -> Result<()> {
    let h = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        h.path().to_owned(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let r = req!(app,"start",{"sim":true,"paused":true,"scene":"stand"})?;
    let id = r["id"].clone();
    let frame = next(&mut rx, "frame").await?;
    assert_eq!(frame["time"], 0.0);
    assert_eq!(frame["angles"].as_array().unwrap().len(), 21);
    req!(app,"control",{"id":id,"sim":true,"op":"target","name":"wrist_pitch_left","value":0.4})?;
    next(&mut rx, "frame").await?;
    req!(app,"control",{"id":id,"sim":true,"op":"step"})?;
    let moved = next(&mut rx, "frame").await?;
    assert!(moved["time"].as_f64().unwrap() > 0.0);
    assert_ne!(moved["angles"][20], frame["angles"][20]);
    req!(app,"control",{"id":id,"sim":true,"op":"close"})?;
    assert_eq!(next(&mut rx, "finished").await?["status"], "stopped");
    let run = req!(app,"start",{"name":"Search","entry":"train.py","mode":"train","params":{"steps":4,"batch":8}})?;
    let r = next(&mut rx, "finished").await?;
    assert_eq!(r["status"], "completed");
    assert_eq!(r["run"]["latest"]["step"], 4);
    let data = req!(app,"events",{"id":run["id"]})?;
    assert_eq!(
        data["events"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|e| e["kind"] == "metric")
            .count(),
        4
    );
    let policy = &r["run"]["checkpoint"]["name"];
    req!(app,"apply",{"id":run["id"],"name":policy})?;
    req!(app,"start",{"mode":"evaluate","entry":"evaluate.py"})?;
    let ev = next(&mut rx, "finished").await?;
    assert_eq!(ev["status"], "completed");
    assert!(ev["run"]["latest"]["values"]["reward"].as_f64().unwrap() > -0.08);
    assert_eq!(req!(app, "history", {})?.as_array().unwrap().len(), 2);
    Ok(())
}
#[tokio::test]
async fn authenticated_desktop_storage_and_read_only_stream() -> Result<()> {
    use island_runtime::{Credentials, serve};
    let h = tempfile::tempdir()?;
    let r = tempfile::tempdir()?;
    let credentials = Credentials::init(r.path(), "luma-1", "1.1.0")?;
    let socket = tokio::net::TcpListener::bind("127.0.0.1:0").await?;
    let code = credentials.pair(socket.local_addr()?)?.encode()?;
    let task = tokio::spawn(serve(r.path().to_owned(), credentials, socket));
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        h.path().to_owned(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let info = req!(app,"connect",{"code":code})?;
    let device = &info["id"];
    assert!(device.is_string());
    let initial = rx.recv().await.unwrap();
    assert_eq!(initial["channel"], "feedback");
    assert!(initial["data"]["frame"].is_null());
    let v = req!(app,"version",{"name":"Check","entry":"controller.py"})?;
    let item = req!(app,"store",{"device":device,"digest":v["digest"]})?;
    assert_eq!(item["digest"], v["digest"]);
    assert_eq!(req!(app,"inventory",{"device":device})?[0]["name"], "Check");
    let packet = req!(app,"fetch",{"device":device,"digest":v["digest"]})?;
    assert_eq!(packet["snapshot"]["entry"], "controller.py");
    let second = tempfile::tempdir()?;
    let other = Core::new(second.path().to_owned(), root(), Arc::new(|_| {}))?;
    req!(other,"connect",{"code":code})?;
    req!(other,"recover",{"device":device,"digest":v["digest"]})?;
    assert_eq!(req!(other, "versions", {})?[0]["digest"], v["digest"]);
    assert!(req!(other,"recover",{"device":device,"digest":v["digest"]}).is_err());
    req!(app, "disconnect", {})?;
    assert!(req!(app,"inspect",{"device":device}).is_err());
    task.abort();
    Ok(())
}

#[tokio::test]
async fn source_operations_preserve_other_editor_changes_and_keep_the_manifest_usable() -> Result<()>
{
    let home = tempfile::tempdir()?;
    let app = Core::new(home.path().into(), root(), Arc::new(|_| {}))?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let path = home.path().join("Projects/Reach");
    let old = "def control(m,d): pass";
    req!(app,"save",{"name":"alt/run.py","content":old})?;
    req!(app,"entry",{"name":"alt/run.py"})?;
    assert!(req!(app,"remove_source",{"name":"alt/run.py","original":old}).is_err());
    let changed =
        req!(app,"rename_source",{"name":"alt/run.py","original":old,"target":"alt/new.py"})?;
    assert_eq!(changed["project"]["entry"], "alt/new.py");
    assert!(!path.join("alt/run.py").exists());
    std::fs::write(path.join("alt/new.py"), "pass")?;
    assert!(req!(app,"save",{"name":"alt/new.py","original":old,"content":"changed"}).is_err());
    assert!(
        req!(app,"rename_source",{"name":"alt/new.py","original":old,"target":"else.py"}).is_err()
    );
    req!(app,"entry",{"name":"controller.py"})?;
    assert!(req!(app,"remove_source",{"name":"alt/new.py","original":old}).is_err());
    assert_eq!(std::fs::read_to_string(path.join("alt/new.py"))?, "pass");
    let changed = req!(app,"remove_source",{"name":"alt/new.py","original":"pass"})?;
    assert!(changed["files"].get("alt/new.py").is_none());
    let recovery = std::fs::read_dir(path.join(".island-removed"))?
        .next()
        .unwrap()?
        .path();
    assert_eq!(
        std::fs::read_to_string(recovery.join("alt/new.py"))?,
        "pass"
    );
    assert!(req!(app,"save",{"name":"CONTROLLER.py","content":"changed"}).is_err());
    Ok(())
}

#[tokio::test]
async fn stops_noisy_jobs_and_reports_failed_controllers() -> Result<()> {
    let h = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        h.path().to_owned(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let user_code = "import sys, time\nprint('x' * 800000)\nsys.stdout.buffer.write(b'\\xffdata\\n')\nprint('ready')\ntime.sleep(60)\n";
    req!(app,"save",{"name":"long.py","content":user_code})?;
    let job = req!(app,"start",{"mode":"custom","entry":"long.py"})?;
    assert!(
        next(&mut rx, "log").await?["text"]
            .as_str()
            .unwrap()
            .contains("omitted")
    );
    assert_eq!(next(&mut rx, "log").await?["text"], "�data");
    assert_eq!(next(&mut rx, "log").await?["text"], "ready");
    req!(app,"control",{"op":"close","id":job["id"]})?;
    assert_eq!(next(&mut rx, "finished").await?["status"], "stopped");
    req!(app,"save",{"name":"broken.py","content":"def control(model,data):\n    raise RuntimeError('test fault')\n"})?;
    req!(app,"start",{"sim":true,"entry":"broken.py"})?;
    let mut found = false;
    loop {
        let evt = tokio::time::timeout(Duration::from_secs(16), rx.recv())
            .await?
            .unwrap();
        let e = &evt["data"];
        if e["kind"] == "log" && e["text"].as_str().unwrap().contains("test fault") {
            found = true;
        }
        if e["kind"] == "finished" {
            assert_eq!(e["status"], "failed");
            break;
        }
    }
    assert!(found);
    Ok(())
}

#[tokio::test]
async fn project_scene_renders_its_own_goal_and_uses_an_immutable_run_snapshot() -> Result<()> {
    let home = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        home.path().into(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let run = req!(app,"start",{"sim":true,"scene":"project","paused":true})?;
    let first = next(&mut rx, "frame").await?;
    assert_eq!(first["scenery"][0]["kind"], "sphere");
    assert_eq!(
        first["scenery"][0]["position"],
        json!([0.248, -0.23, 0.755])
    );
    let dir = home.path().join("Projects/Reach");
    let code = std::fs::read_to_string(dir.join("reward.py"))?;
    assert!(code.contains("0.248"));
    req!(app,"save",{"name":"reward.py","original":code,"content":code.replace("0.248","0.37")})?;
    req!(app,"control",{"id":run["id"],"sim":true,"op":"step"})?;
    let second = next(&mut rx, "frame").await?;
    assert_eq!(second["scenery"], first["scenery"]);
    req!(app,"control",{"id":run["id"],"sim":true,"op":"close"})?;
    next(&mut rx, "finished").await?;
    req!(app,"start",{"sim":true,"scene":"project","control_steps":3,"sample_every":3})?;
    let next_run = next(&mut rx, "frame").await?;
    assert_eq!(next_run["scenery"][0]["position"][0], 0.37);
    assert!(next(&mut rx, "frame").await?["time"].as_f64().unwrap() > 0.02);
    assert_eq!(next(&mut rx, "finished").await?["status"], "completed");
    Ok(())
}

#[tokio::test]
async fn bad_settings_and_unreadable_project_never_trap_startup() -> Result<()> {
    let home = tempfile::tempdir()?;
    let load = || Core::new(home.path().into(), root(), Arc::new(|_| {}));
    std::fs::write(home.path().join("preferences.json"), "{")?;
    let app = load()?;
    assert!(
        req!(app, "data", {})?["recovery"]
            .as_str()
            .unwrap()
            .contains("default")
    );
    assert_eq!(
        std::fs::read_dir(home.path())?
            .flatten()
            .filter(|f| f.path().extension().is_some_and(|s| s == "bak"))
            .count(),
        1
    );
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    req!(app,"create",{"profile":"luma-1","name":"Other"})?;
    drop(app);
    let bad = home.path().join("Projects/Other/invalid.txt");
    std::fs::write(&bad, [0xff])?;
    let app = load()?;
    let data = req!(app, "data", {})?;
    assert_eq!(data["project"]["name"], "Reach");
    assert_eq!(data["trusted"], false);
    assert_eq!(std::fs::read(bad)?, vec![255]);
    assert!(data["recovery"].as_str().unwrap().contains("Other"));
    Ok(())
}
#[tokio::test]
async fn training_preserves_launch_inputs_and_rejects_a_changed_policy() -> Result<()> {
    let home = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        home.path().into(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let script = "from pathlib import Path\nimport island\nPath('controller.py').write_text('edited')\nisland.checkpoint({'x':1},1)";
    req!(app,"save",{"name":"work.py","content":script})?;
    let data = req!(app, "data", {})?;
    let run = req!(app,"start",{"mode":"custom","entry":"work.py"})?;
    let done = next(&mut rx, "finished").await?;
    assert_eq!(done["status"], "completed");
    let reloaded = req!(app,"events",{"id":run["id"]})?;
    assert_eq!(
        reloaded["source"]["controller.py"],
        data["files"]["controller.py"]
    );
    let policy = home.path().join("Projects/Reach/policy.json");
    std::fs::write(&policy, "{}")?;
    assert!(req!(app,"apply",{"id":run["id"],"name":"policy-000001.json","original":data["files"]["policy.json"]}).is_err());
    assert_eq!(std::fs::read_to_string(&policy)?, "{}");
    Ok(())
}

#[tokio::test]
async fn third_party_robot_compiles_installs_simulates_and_round_trips() -> Result<()> {
    let home = tempfile::tempdir()?;
    let source = tempfile::tempdir()?;
    let folder = source.path().join("bench-arm");
    std::fs::create_dir_all(&folder)?;
    let profile = json!({"id":"bench-arm","maker":"Integration tests","name":"Bench arm","schema":1,"version":"1.2.3","motorMeshes":{"shell":"hinge"}});
    std::fs::write(folder.join("profile.json"), profile.to_string())?;
    std::fs::write(
        folder.join("model.xml"),
        r#"<mujoco model="arm">
      <worldbody>
        <body pos="2 1 .5">
          <joint name="hinge" type="hinge" axis="0 1 0" damping="1"/>
          <geom name="shell" type="box" size=".08 .03 .04"/>
        </body>
      </worldbody>
      <actuator><motor joint="hinge" name="torque"/></actuator>
    </mujoco>"#,
    )?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        home.path().into(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let python = req!(app, "data", {})?["interpreter"]
        .as_str()
        .unwrap()
        .to_owned();
    let output = std::process::Command::new(python)
        .arg("-IB")
        .arg(root().join("tools/prepare_profile.py"))
        .arg(&folder)
        .output()?;
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    req!(app,"install",{"path":folder})?;
    assert!(req!(app,"install",{"path":folder}).is_err());
    drop(source);
    let data = req!(app,"create",{"name":"Test arm","profile":"bench-arm","template":"empty"})?;
    assert_eq!(data["project"]["revision"], "1.2.3");
    assert_eq!(data["trusted"], false);
    assert_eq!(data["rig"]["joints"][0]["motor"], "torque");
    assert!(!app.scene("bench-arm")?.is_empty());
    req!(app,"trust",{"path":data["settings"]["project"]})?;
    req!(app,"save",{"name":"controller.py","original":data["files"]["controller.py"],"content":"def control(m,d): d.ctrl[0] = 0.35\n"})?;
    req!(app,"start",{"sim":true,"scene":"stand","control_steps":15,"sample_every":15})?;
    let first = next(&mut rx, "frame").await?;
    assert_eq!(first["angles"], json!([0.0]));
    assert_eq!(
        first["position_joints"],
        json!([]),
        "Torque motors have no position slider"
    );
    let last = next(&mut rx, "frame").await?;
    assert!(last["angles"][0].as_f64().unwrap() > 0.);
    assert_eq!(next(&mut rx, "finished").await?["status"], "completed");
    let record = req!(app,"version",{"name":"Turn","entry":"controller.py"})?;
    let restored = req!(app,"restore",{"name":"Restored","digest":record["digest"]})?;
    assert_eq!(restored["project"]["profile"], "bench-arm");
    assert_eq!(restored["project"]["revision"], "1.2.3");
    assert_eq!(restored["trusted"], false);
    Ok(())
}
#[cfg(unix)]
#[tokio::test]
async fn stopping_a_job_also_closes_its_pool_workers() -> Result<()> {
    let h = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        h.path().to_owned(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    req!(app,"create",{"name":"Reach","profile":"luma-1","template":"reach"})?;
    let worker = "import subprocess, sys, time\nsubprocess.Popen([sys.executable,'-c',\"import time; print('child ready',flush=True); time.sleep(2); open('unexpected', 'w').close()\"])\ntime.sleep(8)";
    req!(app,"save",{"name":"pool.py","content":worker})?;
    let job = req!(app,"start",{"entry":"pool.py","mode":"custom"})?;
    assert_eq!(next(&mut rx, "log").await?["text"], "child ready");
    req!(app,"control",{"op":"close","id":job["id"]})?;
    assert_eq!(next(&mut rx, "finished").await?["status"], "stopped");
    tokio::time::sleep(Duration::from_millis(2300)).await;
    assert!(
        !h.path()
            .join("Runs")
            .join(job["id"].as_str().unwrap())
            .join("work/unexpected")
            .exists()
    );
    Ok(())
}

#[tokio::test]
async fn first_project_drives_and_old_projects_move_to_the_new_profile() -> Result<()> {
    let home = tempfile::tempdir()?;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let app = Core::new(
        home.path().into(),
        root(),
        Arc::new(move |e| {
            let _ = tx.send(e);
        }),
    )?;
    let first = req!(app, "data", {})?;
    assert_eq!(first["project"]["name"], "First steps");
    assert!(first["files"]["blocks.json"].is_string());
    let run = req!(app,"start",{"sim":true,"scene":"free","drive":true,"profile":"luma-1"})?;
    req!(app,"control",{"id":run["id"],"sim":true,"op":"drive","speed":0.2,"turn":0})?;
    loop {
        if next(&mut rx, "frame").await?["robot"]["moving"] == true {
            break;
        }
    }
    req!(app,"control",{"id":run["id"],"sim":true,"op":"close"})?;
    next(&mut rx, "finished").await?;
    let folder = home.path().join("Projects/First steps");
    let file = folder.join("island.json");
    let old = std::fs::read_to_string(&file)?.replace("1.1.0", "1.0.0");
    std::fs::write(&file, old)?;
    assert_eq!(
        req!(app,"open",{"path":folder})?["project"]["revision"],
        "1.1.0"
    );
    let kept = req!(app,"preferences",{"lessons":["move"],"robot":"luma-1"})?;
    assert_eq!(kept["settings"]["lessons"], json!(["move"]));
    assert!(req!(app,"preferences",{"robot":"../x"}).is_err());
    Ok(())
}
