use super::{
    Events,
    projects::{Workspace, from_file, materialize, sources},
};
use anyhow::{Context, Result, ensure};
use island_link::{MAX_TEXT, atomic, label, now, read_limited, source_path};
use serde_json::{Value, json};
use std::sync::atomic::{AtomicU64, Ordering};
use std::{
    fs::{self, File},
    io::Write,
    path::{Path, PathBuf},
    process::Stdio,
    sync::Mutex,
};
use tokio::{
    io::AsyncWriteExt,
    process::Command,
    sync::{mpsc, watch},
};

static SEQUENCE: AtomicU64 = AtomicU64::new(0);
const EVENTS_LIMIT: u64 = 16 * 1024 * 1024;
struct Active {
    id: String,
    control: mpsc::Sender<Value>,
    stop: watch::Sender<bool>,
    task: tokio::task::JoinHandle<()>,
}
type Slot = Mutex<Option<Active>>;
#[derive(Default)]
pub struct Tasks {
    sim: Slot,
    job: Slot,
}

/// Use a private process group for workers and their Python process pools.
/// A live child still owns its PID until wait() reaps it.
struct Worker(tokio::process::Child);
impl Worker {
    fn stop(&mut self) {
        #[cfg(unix)]
        if let Some(id) = self.0.id() {
            use nix::{
                sys::signal::{Signal, killpg},
                unistd::Pid,
            };
            let _ = killpg(Pid::from_raw(id as i32), Signal::SIGKILL);
        }
        let _ = self.0.start_kill();
    }
}
impl Drop for Worker {
    fn drop(&mut self) {
        if self.0.id().is_some() {
            self.stop();
        }
    }
}

pub struct Launch {
    dir: PathBuf,
    entry: String,
    mode: String,
    temp: Option<tempfile::TempDir>,
    python: PathBuf,
    worker: PathBuf,
    settings: Value,
    meta: Value,
}
fn valid_frame(v: &Value) -> bool {
    let numeric = |key: &str, n: usize| {
        v[key]
            .as_array()
            .is_some_and(|a| a.len() == n && a.iter().all(Value::is_number))
    };
    let Some(angles) = v["angles"].as_array() else {
        return false;
    };
    (1..=512).contains(&angles.len())
        && numeric("angles", angles.len())
        && numeric("orientation", 4)
        && numeric("position", 3)
        && numeric("velocity", angles.len())
        && numeric("effort", angles.len())
        && v["timestep"].is_number()
        && v["scenery"].as_array().is_some_and(|props| {
            props.len() <= 128
                && props.iter().all(|p| {
                    let vector = |name: &str, n: usize| {
                        p[name]
                            .as_array()
                            .is_some_and(|a| a.len() == n && a.iter().all(Value::is_number))
                    };
                    vector("size", 3)
                        && vector("rgba", 4)
                        && vector("position", 3)
                        && vector("rotation", 4)
                        && p["kind"].is_string()
                })
        })
        && v["paused"].is_boolean()
        && v["time"].is_number()
        && v["contacts"].is_u64()
        && v["overrides"]
            .as_object()
            .is_some_and(|m| m.values().all(Value::is_number))
        && v["position_joints"]
            .as_array()
            .is_some_and(|a| a.len() <= angles.len() && a.iter().all(Value::is_string))
}
impl Launch {
    pub fn prepare(workspace: &Workspace, args: &Value, sim: bool) -> Result<Self> {
        // Drive runs no project code: only the bundled motion of the chosen robot.
        let drive = sim && args["drive"].as_bool().unwrap_or(false);
        ensure!(
            workspace.trusted || drive,
            "Review the project and allow its code to run first."
        );
        let project = workspace.project()?;
        let scene = args["scene"].as_str().unwrap_or("stand").to_string();
        ensure!(
            matches!(scene.as_str(), "stand" | "free" | "ice" | "project"),
            "Unknown simulation scene"
        );
        let entry = args["entry"].as_str().unwrap_or(&project.entry).to_string();
        source_path(&entry)?;
        let files = sources(&workspace.prefs.project)?;
        ensure!(
            scene != "project" || files.contains_key("environment.py"),
            "This project has no environment.py"
        );
        ensure!(
            entry.ends_with(".py") && files.contains_key(&entry),
            "Choose a Python file in this project"
        );
        let name = args["name"].as_str().unwrap_or(&project.name).to_string();
        label(&name)?;
        let mode = if sim {
            "sim"
        } else {
            args["mode"].as_str().unwrap_or("custom")
        }
        .to_string();
        ensure!(
            matches!(
                mode.as_str(),
                "sim" | "train" | "evaluate" | "custom" | "file"
            ) && (sim == (mode == "sim")),
            "Invalid mode"
        );
        let params = args.get("params").cloned().unwrap_or(json!({}));
        let argv = args.get("args").cloned().unwrap_or(json!([]));
        ensure!(
            params.is_object()
                && argv
                    .as_array()
                    .is_some_and(|v| v.iter().all(Value::is_string)),
            "Use a JSON object for parameters and an array of strings for arguments"
        );
        ensure!(
            params.to_string().len() + argv.to_string().len() < 16000,
            "Use a configuration file for large parameters"
        );
        let id = format!(
            "{}-{}-{}",
            now(),
            std::process::id(),
            SEQUENCE.fetch_add(1, Ordering::Relaxed)
        );
        let temp = sim.then(tempfile::tempdir).transpose()?;
        let dir = if let Some(t) = &temp {
            t.path().to_owned()
        } else {
            workspace.home.join("Runs").join(&id)
        };
        fs::create_dir_all(dir.join("artifacts"))?;
        fs::create_dir_all(dir.join("source"))?;
        materialize(&dir.join("source"), &files)?;
        // Preserve the launch inputs even when a training script changes its own working files.
        if !sim {
            materialize(&dir.join("work"), &files)?;
        }
        let profile = match args["profile"].as_str() {
            Some(id) if drive => {
                ensure!(
                    workspace.bundled(id),
                    "Drive needs a robot that ships with Studio"
                );
                workspace.profile_path(id)?
            }
            _ => workspace.current_profile()?,
        };
        let count = args["control_steps"].as_u64().unwrap_or(0);
        ensure!(
            count <= 10_000_000,
            "Choose at most 10 million control steps"
        );
        let settings = json!({"profile":profile,"control_steps":count,"sample_every":args["sample_every"].as_u64().unwrap_or(1).max(1),"artifacts":dir.join("artifacts"),"scene":scene,"speed":args["speed"].as_f64().unwrap_or(1.),"paused":args["paused"].as_bool().unwrap_or(false),"params":params,"args":argv,"drive":drive});
        let meta = json!({"id":id,"name":name,"mode":mode,"entry":entry,"scene":scene,"profile":project.profile,
            "project":project.name,"path":workspace.prefs.project,"revision":project.revision,"params":params,"args":argv,
            "started":now(),"status":"running","ended":null,"latest":null,"checkpoint":null});
        Ok(Self {
            dir,
            temp,
            mode,
            entry,
            meta,
            settings,
            python: workspace.python(),
            worker: workspace.resources.join("python/worker.py"),
        })
    }
}
impl Tasks {
    fn slot(&self, sim: bool) -> &Slot {
        if sim { &self.sim } else { &self.job }
    }
    pub fn active(&self, sim: bool) -> Option<String> {
        self.slot(sim)
            .lock()
            .unwrap()
            .as_ref()
            .filter(|v| !v.task.is_finished())
            .map(|v| v.id.clone())
    }
    pub fn control(&self, sim: bool, args: Value) -> Result<()> {
        let slot = self.slot(sim).lock().unwrap();
        let active = slot.as_ref().context("No active process")?;
        ensure!(args["id"] == active.id, "This process has ended");
        let op = args["op"].as_str().context("Choose an action")?;
        ensure!(
            op == "close"
                || sim
                    && matches!(
                        op,
                        "play" | "pause" | "speed" | "step" | "release" | "target" | "drive"
                    ),
            "Invalid process action"
        );
        if op == "close" {
            let _ = active.stop.send(true);
        } else {
            active
                .control
                .try_send(args)
                .context("Worker unavailable")?;
        }
        Ok(())
    }
    pub fn shutdown(&self) {
        for slot in [&self.sim, &self.job] {
            if let Some(a) = slot.lock().unwrap().take() {
                a.task.abort();
            }
        }
    }
    pub fn start(&self, launch: Launch, emit: Events) -> Result<Value> {
        let sim = launch.mode == "sim";
        let mut guard = self.slot(sim).lock().unwrap();
        ensure!(
            guard.as_ref().is_none_or(|t| t.task.is_finished()),
            "Stop the current process before starting another."
        );
        let mut command = Command::new(&launch.python);
        #[cfg(unix)]
        command.process_group(0);
        #[cfg(windows)]
        command.creation_flags(0x08000000); // CREATE_NO_WINDOW
        let mut child = command
            .args(["-I", "-X", "utf8", "-Bu"])
            .arg(&launch.worker)
            .arg(if sim { "sim" } else { "job" })
            .arg(&launch.entry)
            .current_dir(launch.dir.join(if sim { "source" } else { "work" }))
            .env("ISLAND_TASK", launch.settings.to_string())
            .stdin(if sim { Stdio::piped() } else { Stdio::null() })
            .stdout(Stdio::piped())
            .stderr(Stdio::piped())
            .kill_on_drop(true)
            .spawn()
            .with_context(|| {
                format!(
                    "Could not launch Python at {}. Check Settings.",
                    launch.python.display()
                )
            })?;
        let mut input = child.stdin.take();
        let mut out = crate::lines::Lines::new(child.stdout.take().unwrap());
        let mut err = crate::lines::Lines::new(child.stderr.take().unwrap());
        let mut child = Worker(child);
        let mut meta = launch.meta.clone();
        let id = meta["id"].as_str().unwrap().to_owned();
        let meta_file = launch.dir.join("run.json");
        let lease = if sim {
            None
        } else {
            let file = File::create_new(launch.dir.join("run.lock"))?;
            file.lock()?;
            Some(file)
        };
        let mut output = if !sim {
            atomic(&meta_file, &serde_json::to_vec(&meta)?, false)?;
            Some(File::create(launch.dir.join("events.jsonl"))?)
        } else {
            None
        };
        let (tx, mut rx) = mpsc::channel::<Value>(96);
        let (stop, mut halted) = watch::channel(false);
        let task_id = id.clone();
        let task = tokio::spawn(async move {
            let _hold = launch.temp;
            let _lease = lease;
            let send = |event: &Value| {
                emit(json!({"channel":if sim{"simulation"}else{"job"},"id":task_id,"data":event}))
            };
            let mut size = 0;
            let mut logged = 0;
            let mut stopped = false;
            let mut out_open = true;
            let mut err_open = true;
            while out_open || err_open {
                let (line, is_error) = tokio::select! {
                    _=halted.changed()=>{
                        stopped=true;
                        child.stop();
                        break;
                    }
                    cmd=rx.recv(),if sim=>{
                        if let Some(cmd)=cmd && let Some(pipe)=input.as_mut(){
                            let bytes=format!("{cmd}\n");
                            tokio::select!{
                               _=halted.changed()=>{stopped=true;child.stop();break;}
                               _=pipe.write_all(bytes.as_bytes())=>{}
                            }
                        }
                        continue;
                    }
                    item=out.next_line(),if out_open=>{
                        match item{Ok(Some(s))=>(s,false),_=>{out_open=false;continue}}
                    }
                    item=err.next_line(),if err_open=>{
                        match item{Ok(Some(s))=>(s,true),_=>{err_open=false;continue}}
                    }
                };
                let record = (!is_error && line.len() < 256 * 1024)
                    .then(|| line.strip_prefix("@island:"))
                    .flatten()
                    .and_then(|s| serde_json::from_str::<Value>(s).ok())
                    .filter(|v| match v["kind"].as_str() {
                        Some("frame") => sim && valid_frame(v),
                        Some("metric") => {
                            !sim && v["values"].as_object().is_some_and(|m| {
                                !m.is_empty() && m.len() <= 64 && m.values().all(Value::is_number)
                            }) && v["step"].is_u64()
                                && v["total"].is_u64()
                        }
                        Some("checkpoint") => {
                            !sim && v["name"]
                                .as_str()
                                .is_some_and(|n| n.ends_with(".json") && label(n).is_ok())
                        }
                        _ => false,
                    });
                let evt = if let Some(v) = record {
                    v
                } else {
                    logged += 1;
                    if logged > 5000 {
                        continue;
                    }
                    json!({"kind":"log","error":is_error,"text":if logged==5000{"Log limit reached.".into()}else{line.chars().take(4096).collect::<String>()}})
                };
                if let Some(file) = &mut output {
                    if size < EVENTS_LIMIT {
                        let text = evt.to_string();
                        size += text.len() as u64 + 1;
                        if writeln!(file, "{text}").is_err() {
                            size = EVENTS_LIMIT;
                            meta["truncated"] = json!(true)
                        }
                    } else {
                        meta["truncated"] = json!(true);
                    }
                    if evt["kind"] == "metric" {
                        meta["latest"] = evt.clone();
                    }
                    if evt["kind"] == "checkpoint" {
                        meta["checkpoint"] = evt.clone();
                    }
                }
                send(&evt);
            }
            let status = tokio::select! {
                v=child.0.wait()=>v,
                _=halted.changed()=>{stopped=true; child.stop();child.0.wait().await}
            };
            let success = status.is_ok_and(|v| v.success());
            meta["status"] = json!(if stopped {
                "stopped"
            } else if success {
                "completed"
            } else {
                "failed"
            });
            meta["ended"] = json!(now());
            if !sim && let Err(e) = atomic(&meta_file, meta.to_string().as_bytes(), true) {
                send(&json!({"kind":"log","error":true,"text":e.to_string()}))
            }
            send(&json!({"kind":"finished","status":meta["status"],"run":meta}));
        });
        *guard = Some(Active {
            id,
            task,
            control: tx,
            stop,
        });
        Ok(launch.meta)
    }
}
impl Drop for Tasks {
    fn drop(&mut self) {
        self.shutdown();
    }
}

pub fn run_dir(home: &Path, id: &str) -> Result<PathBuf> {
    ensure!(
        !id.is_empty() && id.bytes().all(|b| b.is_ascii_digit() || b == b'-'),
        "Invalid run ID"
    );
    Ok(home.join("Runs").join(id))
}
pub fn history(home: &Path, active: Option<&str>) -> Result<Vec<Value>> {
    let mut result = Vec::new();
    for e in fs::read_dir(home.join("Runs"))? {
        let path = e?.path().join("run.json");
        if !path.is_file() {
            continue;
        }
        let mut m: Value = from_file(&path)?;
        if m["status"] == "running" && m["id"].as_str() != active {
            let running = File::open(path.with_file_name("run.lock"))
                .is_ok_and(|f| matches!(f.try_lock(), Err(std::fs::TryLockError::WouldBlock)));
            if !running {
                m["status"] = json!("interrupted")
            }
        }
        result.push(m);
    }
    result.sort_by_key(|m| std::cmp::Reverse(m["started"].as_u64()));
    Ok(result)
}
pub fn events(home: &Path, id: &str) -> Result<Value> {
    let path = run_dir(home, id)?;
    let data = read_limited(&path.join("events.jsonl"), EVENTS_LIMIT as usize + MAX_TEXT)?;
    let values: Vec<Value> = std::str::from_utf8(&data)?
        .lines()
        .filter_map(|l| serde_json::from_str(l).ok())
        .collect();
    let artifacts = fs::read_dir(path.join("artifacts"))?
        .flatten()
        .filter(|e| e.file_type().is_ok_and(|f| f.is_file()))
        .map(|e| e.file_name().to_string_lossy().into_owned())
        .collect::<Vec<_>>();
    Ok(json!({"events":values,"artifacts":artifacts,"source":sources(&path.join("source"))?}))
}
pub fn apply_policy(ws: &Workspace, id: &str, name: &str, baseline: Option<&Value>) -> Result<()> {
    label(name)?;
    let dir = run_dir(&ws.home, id)?;
    let run: Value = from_file(&dir.join("run.json"))?;
    ensure!(
        run["profile"] == ws.project()?.profile && run["revision"] == ws.project()?.revision,
        "Choose a compatible project first"
    );
    ensure!(
        name.ends_with(".json"),
        "Only JSON policies can be loaded by this action"
    );
    let target = dir.join("artifacts").join(name);
    ensure!(
        target.symlink_metadata()?.is_file(),
        "Expected a regular checkpoint"
    );
    let policy: Value = from_file(&target)?;
    ensure!(policy.is_object(), "Choose a JSON policy object");
    let original = sources(&ws.prefs.project)?;
    if let Some(expected) = baseline {
        ensure!(
            expected.as_str() == original.get("policy.json").map(String::as_str),
            "The current policy changed outside Studio. Reload the project files before loading a checkpoint."
        );
    }
    let content = serde_json::to_string_pretty(&policy)? + "\n";
    ws.save(
        "policy.json",
        &content,
        original.get("policy.json").map(String::as_str),
    )
}
