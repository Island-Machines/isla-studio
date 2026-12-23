//! One interactive shell per local workspace. No remote shell/PTY transport.
use super::{Events, projects::Workspace};
use anyhow::{Result, ensure};
use base64::{Engine, engine::general_purpose::STANDARD};
use portable_pty::{ChildKiller, CommandBuilder, MasterPty, PtySize, native_pty_system};
use serde_json::{Value, json};
use std::{
    io::{Read, Write},
    sync::{
        Arc,
        atomic::{AtomicBool, Ordering},
    },
};

pub struct Terminal {
    pub id: String,
    master: Box<dyn MasterPty + Send>,
    writer: Box<dyn Write + Send>,
    killer: Box<dyn ChildKiller + Send + Sync>,
    exited: Arc<AtomicBool>,
}
fn dimensions(args: &Value) -> PtySize {
    PtySize {
        cols: args["cols"].as_u64().unwrap_or(80).clamp(8, 500) as u16,
        rows: args["rows"].as_u64().unwrap_or(16).clamp(2, 200) as u16,
        pixel_width: 0,
        pixel_height: 0,
    }
}
impl Drop for Terminal {
    fn drop(&mut self) {
        if !self.exited.load(Ordering::Acquire) {
            let _ = self.killer.kill();
        }
    }
}
impl Terminal {
    pub fn open(ws: &Workspace, id: &str, args: &Value, emit: Events) -> Result<Self> {
        ensure!(
            ws.trusted,
            "Approve this project before opening a local terminal"
        );
        let pty = native_pty_system().openpty(dimensions(args))?;
        let shell = if cfg!(windows) {
            std::env::var("COMSPEC").unwrap_or_else(|_| "cmd.exe".into())
        } else {
            std::env::var("SHELL").unwrap_or_else(|_| "/bin/sh".into())
        };
        let mut cmd = CommandBuilder::new(shell);
        cmd.cwd(&ws.prefs.project);
        cmd.env("TERM", "xterm-256color");
        cmd.env("ISLAND_PROJECT", &ws.prefs.project);
        cmd.env("ISLAND_PROFILE_PATH", ws.current_profile()?);
        if let Some(bin) = ws.python().parent() {
            let env = std::env::var_os("PATH").unwrap_or_default();
            let paths = std::iter::once(bin.to_owned()).chain(std::env::split_paths(&env));
            cmd.env("PATH", std::env::join_paths(paths)?);
        }
        let mut reader = pty.master.try_clone_reader()?;
        let writer = pty.master.take_writer()?;
        let mut child = pty.slave.spawn_command(cmd)?;
        let killer = child.clone_killer();
        drop(pty.slave);
        let exited = Arc::new(AtomicBool::new(false));
        let state = exited.clone();
        let key = id.to_owned();
        let out = emit.clone();
        let session = key.clone();
        std::thread::spawn(move || {
            let mut buf = vec![0; 16384];
            while let Ok(n) = reader.read(&mut buf) {
                if n == 0 {
                    break;
                }
                out(
                    json!({"id":key,"channel":"terminal","data":{"bytes":STANDARD.encode(&buf[..n])}}),
                );
            }
        });
        std::thread::spawn(move || {
            let status = child.wait().ok().map(|r| r.exit_code());
            state.store(true, Ordering::Release);
            emit(json!({"id":session,"channel":"terminal","data":{"exit":status}}));
        });
        Ok(Self {
            id: id.into(),
            master: pty.master,
            writer,
            killer,
            exited,
        })
    }
    pub fn update(&mut self, args: &Value) -> Result<()> {
        ensure!(
            !self.exited.load(Ordering::Acquire),
            "The terminal has closed."
        );
        if let Some(data) = args["input"].as_str() {
            ensure!(data.len() <= 1024 * 1024, "Terminal paste exceeds 1 MiB");
            self.writer.write_all(data.as_bytes())?;
            self.writer.flush()?;
        } else {
            self.master.resize(dimensions(args))?;
        }
        Ok(())
    }
}
