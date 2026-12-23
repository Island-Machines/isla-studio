use anyhow::{Context, Result, bail};
use island_runtime::{Credentials, serve_with_feedback};
use std::{env, path::PathBuf};
use tokio::net::TcpListener;

#[tokio::main(flavor = "current_thread")]
async fn main() -> Result<()> {
    let mut args = env::args().skip(1);
    let action = args.next().unwrap_or_default();
    let root = PathBuf::from(
        env::var_os("ISLAND_RUNTIME_DIR").unwrap_or_else(|| "island-runtime-data".into()),
    );
    match action.as_str() {
        "serve" => {
            let addr = args.next().unwrap_or_else(|| "127.0.0.1:48165".into());
            let profile = env::var("ISLAND_PROFILE").unwrap_or_else(|_| "luma-1".into());
            let version = env::var("ISLAND_REVISION").unwrap_or_else(|_| "1.1.0".into());
            let identity = Credentials::init(&root, &profile, &version)?;
            let listener = TcpListener::bind(addr).await?;
            let movement = if env::var("ISLAND_ALLOW_MOTION").as_deref() == Ok("1") {
                Some(PathBuf::from(env::var_os("ISLAND_MOVEMENT_DIR").context(
                    "Set ISLAND_MOVEMENT_DIR to the folder that contains movement",
                )?))
            } else {
                None
            };
            eprintln!(
                "Island Runtime listening on {} • motion {}",
                listener.local_addr()?,
                if movement.is_some() { "ON" } else { "off" }
            );
            let feedback = env::var_os("ISLAND_FEEDBACK_PATH")
                .map(PathBuf::from)
                .unwrap_or_else(|| root.join("feedback.json"));
            serve_with_feedback(root, identity, listener, feedback, movement).await?;
        }
        "pair" => {
            let host = args
                .next()
                .context("Supply the reachable IP:port of this runtime")?;
            println!(
                "{}",
                Credentials::read(&root)?.pair(host.parse()?)?.encode()?
            );
        }
        "id" => {
            println!(
                "{}",
                island_link::digest(Credentials::read(&root)?.cert.as_bytes())
            );
        }
        "rotate-key" => {
            Credentials::read(&root)?.rotate(&root)?;
            eprintln!("Restart the runtime to invalidate all prior pairing keys.");
        }
        _ => bail!(
            "island-runtime serve [bind-IP:port] | pair <IP:port> | id | rotate-key\nSet ISLAND_RUNTIME_DIR to a private persistent state directory."
        ),
    }
    Ok(())
}
