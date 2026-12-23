//! Host-independent operations shared by the desktop app and local developer tooling.
mod device;
mod lines;
pub mod projects;
mod rig;
mod tasks;
mod terminal;
use anyhow::{Context, Result, bail, ensure};
use device::Link;
use island_link::{Bundle, MAX_BUNDLE, atomic, read_limited};
use projects::Workspace;
use serde_json::{Value, json};
use std::{
    path::{Path, PathBuf},
    sync::{Arc, Mutex},
    time::Duration,
};
use tasks::{Launch, Tasks};
use tokio::time::timeout;

pub type Events = Arc<dyn Fn(Value) + Send + Sync>;
pub struct Core {
    workspace: Mutex<Workspace>,
    tasks: Tasks,
    emit: Events,
    link: tokio::sync::Mutex<Option<Link>>,
    terminal: Mutex<Option<terminal::Terminal>>,
}
/// Non-interactive checks must not open a console window on Windows.
fn python_tool(python: &Path) -> std::process::Command {
    let mut c = std::process::Command::new(python);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        c.creation_flags(0x08000000);
    }
    c.args(["-I", "-X", "utf8", "-Bu"]);
    c
}
fn field<'a>(v: &'a Value, name: &str) -> Result<&'a str> {
    v[name].as_str().with_context(|| format!("Missing {name}"))
}
fn flag(v: &Value, name: &str) -> bool {
    v[name].as_bool().unwrap_or(false)
}
impl Core {
    pub fn new(home: PathBuf, resources: PathBuf, emit: Events) -> Result<Arc<Self>> {
        Ok(Arc::new(Self {
            workspace: Mutex::new(Workspace::load(home, resources)?),
            tasks: Tasks::default(),
            emit,
            link: Default::default(),
            terminal: Default::default(),
        }))
    }
    /// Isolated CLI selection must never switch the open desktop project.
    pub fn for_cli(
        home: PathBuf,
        resources: PathBuf,
        project: Option<&Path>,
        allow: bool,
        emit: Events,
    ) -> Result<Arc<Self>> {
        let app = Self::new(home, resources, emit)?;
        {
            let mut ws = app.workspace.lock().unwrap();
            if let Some(folder) = project {
                ws.select(folder, allow)?;
            }
            ws.trusted = allow;
        }
        Ok(app)
    }
    pub fn scene(&self, id: &str) -> Result<Vec<u8>> {
        self.workspace.lock().unwrap().scene(id)
    }
    pub fn shutdown(&self) {
        self.terminal.lock().unwrap().take();
        self.tasks.shutdown();
    }
    pub async fn call(self: &Arc<Self>, action: String, args: Value) -> Result<Value> {
        let get = |k: &str| field(&args, k);
        match action.as_str() {
            "connect" => {
                let mut guard = self.link.lock().await;
                let (connection, info) = Link::new(get("code")?, self.emit.clone()).await?;
                *guard = Some(connection);
                Ok(json!(info))
            }
            "disconnect" => {
                self.link.lock().await.take();
                Ok(Value::Null)
            }
            "recover" => {
                let digest = get("digest")?.to_owned();
                let response = {
                    let mut guard = self.link.lock().await;
                    let link = guard.as_mut().context("Connect a device first")?;
                    timeout(Duration::from_secs(15), link.perform("fetch", &args, None))
                        .await
                        .context("Device did not respond")??
                };
                let this = self.clone();
                tokio::task::spawn_blocking(move || {
                    let b: Bundle = serde_json::from_value(response)?;
                    ensure!(b.digest == digest, "Stored copy changed");
                    let ws = this.workspace.lock().unwrap();
                    let record = ws.save_bundle(b)?;
                    Ok(json!(record))
                })
                .await?
            }
            "inventory" | "inspect" | "review" | "store" | "rename" | "remove" | "fetch" => {
                let package = if action == "store" {
                    Some(self.workspace.lock().unwrap().package(get("digest")?)?)
                } else {
                    None
                };
                let mut guard = self.link.lock().await;
                let link = guard.as_mut().context("Connect a device first")?;
                timeout(
                    Duration::from_secs(12),
                    link.perform(&action, &args, package),
                )
                .await
                .context("Device did not respond")?
            }
            "move" => {
                let (mut client, request) = self
                    .link
                    .lock()
                    .await
                    .as_ref()
                    .context("Connect a device first")?
                    .order(&args)?;
                let reply = timeout(Duration::from_secs(12), client.r#move(request))
                    .await
                    .context("The robot did not answer")?
                    .map_err(|e| anyhow::anyhow!("{}", e.message()))?;
                Ok(json!(reply.into_inner()))
            }
            "start" => {
                let sim = flag(&args, "sim");
                let this = self.clone();
                let prepared = tokio::task::spawn_blocking(move || {
                    Launch::prepare(&this.workspace.lock().unwrap(), &args, sim)
                })
                .await??;
                self.tasks.start(prepared, self.emit.clone())
            }
            "control" => {
                self.tasks.control(flag(&args, "sim"), args)?;
                Ok(Value::Null)
            }
            _ => {
                let this = self.clone();
                tokio::task::spawn_blocking(move || this.local(&action, args)).await?
            }
        }
    }
    fn local(&self, action: &str, args: Value) -> Result<Value> {
        let mut ws = self.workspace.lock().unwrap();
        let get = |k: &str| field(&args, k);
        let folder = || -> Result<&Path> { Ok(Path::new(get("path")?)) };
        if matches!(action, "open" | "create" | "restore") {
            ensure!(
                self.tasks.active(true).is_none(),
                "Reset the simulation before changing projects"
            );
        }
        match action {
            "data" => {}
            "terminal" => {
                let mut slot = self.terminal.lock().unwrap();
                let id = get("id")?;
                if get("op")? == "open" {
                    ensure!(
                        ws.prefs.project.as_os_str() == get("path")?,
                        "Project has changed"
                    );
                    *slot = Some(terminal::Terminal::open(&ws, id, &args, self.emit.clone())?);
                } else if let Some(t) = slot.as_mut().filter(|v| v.id == id) {
                    if get("op")? == "close" {
                        slot.take();
                    } else {
                        t.update(&args)?;
                    }
                }
                return Ok(Value::Null);
            }
            "rig" => {
                return projects::from_file(&ws.profile_path(get("profile")?)?.join("rig.json"));
            }
            "trust" => {
                ensure!(
                    ws.prefs.project.as_os_str() == get("path")?,
                    "Project changed"
                );
                ws.trusted = true;
            }
            "create" => ws.create(
                get("name")?,
                get("profile")?,
                args["parent"].as_str().map(Path::new),
                args["template"].as_str().unwrap_or("python"),
                None,
            )?,
            "open" => ws.open(folder()?, false)?,
            "install" => ws.install_profile(folder()?)?,
            "entry" => ws.set_entry(get("name")?)?,
            "rename_source" => {
                ws.move_source(get("name")?, Some(get("target")?), get("original")?)?
            }
            "remove_source" => ws.move_source(get("name")?, None, get("original")?)?,
            "save" => {
                ws.save(get("name")?, get("content")?, args["original"].as_str())?;
                return Ok(Value::Null);
            }
            "preferences" => {
                if let Some(v) = args["theme"].as_str() {
                    ensure!(matches!(v, "default" | "futuristic"), "Invalid theme");
                    ws.prefs.theme = v.into();
                }
                if let Some(v) = args["resolution"].as_str() {
                    ensure!(
                        matches!(v, "economy" | "balanced" | "high" | "compatibility"),
                        "Invalid graphics quality"
                    );
                    ws.prefs.resolution = v.into();
                }
                if let Some(v) = args["shadows"].as_bool() {
                    ws.prefs.shadows = v;
                }
                if let Some(v) = args["font_size"].as_u64() {
                    ws.prefs.font_size = v.clamp(12, 28) as u8;
                }
                if let Some(v) = args["python"].as_str() {
                    ensure!(
                        v.is_empty() || (Path::new(v).is_absolute() && Path::new(v).is_file()),
                        "Choose a Python executable"
                    );
                    ws.prefs.python = v.into();
                    ws.trusted = false;
                }
                if let Some(v) = args["robot"].as_str() {
                    ws.profile_path(v)?;
                    ws.prefs.robot = v.into();
                }
                if let Some(v) = args["lessons"].as_array() {
                    ensure!(v.len() <= 64, "Too many lessons");
                    ws.prefs.lessons = v
                        .iter()
                        .filter_map(|x| x.as_str().map(str::to_owned))
                        .collect();
                }
                if let Some(v) = args["templates"].as_array() {
                    ensure!(
                        v.len() < 64 && args["templates"].to_string().len() < 131072,
                        "Too many presets"
                    );
                    ws.prefs.templates = v.clone();
                }
                ws.persist()?;
            }
            "probe" => {
                let result = python_tool(&ws.python())
                    .arg(ws.resources.join("python/worker.py"))
                    .arg("probe")
                    .env_remove("ISLAND_TASK")
                    .output()
                    .context("Could not start Python")?;
                ensure!(
                    result.status.success(),
                    "{}",
                    String::from_utf8_lossy(&result.stderr)
                );
                return Ok(serde_json::from_slice(&result.stdout)?);
            }
            "versions" => return Ok(json!(ws.records()?)),
            "version" => return Ok(json!(ws.publish(get("name")?, get("entry")?)?)),
            "package" => return Ok(json!(ws.package(get("digest")?)?)),
            "restore" => {
                let b = ws.package(get("digest")?)?;
                let id = b.snapshot.profile.clone();
                ws.create(get("name")?, &id, None, "empty", Some(b.snapshot))?;
            }
            "import" => {
                return Ok(json!(ws.save_bundle(Bundle::decode(&read_limited(
                    folder()?,
                    MAX_BUNDLE
                )?)?)?));
            }
            "export" => {
                let dest = folder()?;
                ensure!(
                    dest.extension().is_some_and(|v| v == "islandpkg"),
                    "Use the .islandpkg extension."
                );
                atomic(
                    dest,
                    &serde_json::to_vec(&ws.package(get("digest")?)?)?,
                    false,
                )?;
                return Ok(Value::Null);
            }
            "report" => {
                let dest = folder()?;
                ensure!(
                    dest.extension().is_some_and(|v| v == "json"),
                    "Use the .json extension"
                );
                let data = serde_json::to_vec_pretty(&args["report"])?;
                ensure!(data.len() <= MAX_BUNDLE, "Report too large");
                atomic(dest, &data, false)?;
                return Ok(Value::Null);
            }
            "history" => {
                return Ok(json!(tasks::history(
                    &ws.home,
                    self.tasks.active(false).as_deref()
                )?));
            }
            "events" => return tasks::events(&ws.home, get("id")?),
            "apply" => tasks::apply_policy(&ws, get("id")?, get("name")?, args.get("original"))?,
            _ => bail!("Unknown Studio command"),
        }
        ws.data()
    }
}
