//! Noninteractive, JSON-first entry point. All execution is local and opt-in.
use anyhow::{Context, Result, bail, ensure};
use island_core::Core;
use serde_json::{Value, json};
use std::{
    env,
    io::{self, Write},
    path::PathBuf,
    sync::Arc,
};
use tokio::sync::mpsc;

const USAGE: &str = r#"Island Studio  •  Local automation

island <command> [--project FOLDER] [--trust-project] [--json OBJECT]

info        Current project, source names, profiles and interpreter
history     Local run records
events      Saved run data                        {"id":"..."}
versions    Library records
package     Inspect an immutable version           {"digest":"..."}
import      Add a local package after checks       {"path":"..."}
export      Save an .islandpkg                     {"digest":"...","path":"..."}
publish     Check and save a local version         {"name":"...","entry":"main.py"}
simulate    Step MuJoCo and emit measured frames    {"control_steps":100,"sample_every":10}
train       Run train.py, override with entry       {"params":{"seed":7}}
evaluate    Run evaluate.py, override with entry    {"scene":"stand"}
run         Custom script                          {"entry":"job.py","args":["--fast"]}

Use --trust-project for simulate, train, evaluate and run after reviewing local
scripts and dependencies. These commands run with your account privileges.
They emit JSON Lines. ISLAND_HOME selects a separate user data directory.
These commands never move a real robot. For input from stdin use --json -."#;

fn print_json(v: &Value) -> Result<()> {
    let mut out = io::stdout().lock();
    serde_json::to_writer(&mut out, v)?;
    writeln!(out)?;
    out.flush()?;
    Ok(())
}

#[tokio::main(flavor = "current_thread")]
async fn main() -> Result<()> {
    let mut flags = env::args().skip(1);
    let command = flags.next().unwrap_or_default();
    if matches!(command.as_str(), "" | "-h" | "--help" | "help") {
        println!("{USAGE}");
        return Ok(());
    }
    let mut trusted = false;
    let mut project = None;
    let mut args = json!({});
    while let Some(k) = flags.next() {
        match k.as_str() {
            "--project" => {
                project = Some(PathBuf::from(
                    flags.next().context("Supply a project folder")?,
                ))
            }
            "--trust-project" => trusted = true,
            "--json" => {
                let s = flags.next().context("Supply an input object")?;
                args = if s == "-" {
                    serde_json::from_reader(io::stdin())?
                } else {
                    serde_json::from_str(&s)?
                };
                ensure!(args.is_object(), "Input must be a JSON object");
            }
            _ => bail!("Unknown option {k}\n{USAGE}"),
        }
    }
    let home = if let Some(dir) = env::var_os("ISLAND_HOME") {
        PathBuf::from(dir)
    } else {
        env::home_dir()
            .context("Set ISLAND_HOME")?
            .join("Island Studio")
    };
    let mut resources = env::current_exe()?.parent().unwrap().join("studio");
    if cfg!(debug_assertions) && !resources.is_dir() {
        resources = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("../..")
            .canonicalize()?;
    }
    ensure!(
        resources.join("profiles/luma-1/rig.json").is_file(),
        "Run island alongside its packaged studio folder"
    );
    let (tx, mut queue) = mpsc::unbounded_channel();
    let core = Core::for_cli(
        home,
        resources,
        project.as_deref(),
        trusted,
        Arc::new(move |msg| {
            let _ = tx.send(msg);
        }),
    )?;
    let action = match command.as_str() {
        "info" => "data",
        "package" | "import" | "export" | "history" | "events" | "versions" => &command,
        "publish" => "version",
        "simulate" | "train" | "evaluate" | "run" => {
            ensure!(
                trusted,
                "Review your code before running with --trust-project"
            );
            let sim = command == "simulate";
            args["sim"] = json!(sim);
            args["mode"] = json!(if command == "run" { "custom" } else { &command });
            if sim {
                if args.get("control_steps").is_none() {
                    args["control_steps"] = json!(100)
                }
                ensure!(
                    args["control_steps"].as_u64().is_some_and(|n| n > 0),
                    "control_steps must be positive"
                );
                args["paused"] = json!(false);
            } else if args["entry"].is_null() {
                ensure!(command != "run", "Supply the script via entry");
                args["entry"] = json!(format!("{command}.py"));
            }
            "start"
        }
        _ => bail!("Unknown command {command}\n{USAGE}"),
    };
    let response = core.call(action.into(), args).await?;
    if action == "data" {
        let names: Vec<_> = response["files"].as_object().unwrap().keys().collect();
        return print_json(
            &json!({"project":response["project"],"path":response["settings"]["project"],
            "files":names,"interpreter":response["interpreter"],"profiles":response["profiles"],"home":response["home"]}),
        );
    }
    if action != "start" {
        return print_json(&response);
    }
    print_json(&json!({"kind":"started","run":response}))?;
    loop {
        tokio::select! {
            msg=queue.recv()=>{
                let msg=msg.context("Worker channel closed")?;
                let data=&msg["data"];
                print_json(data)?;
                if data["kind"]=="finished" {
                    ensure!(data["status"]=="completed","Local task {}",data["status"]);return Ok(())
                }
            }
            _=tokio::signal::ctrl_c()=>{
                core.call("control".into(),json!({"id":response["id"],"sim":command=="simulate","op":"close"})).await?;
            }
        }
    }
}
