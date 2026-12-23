#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use island_core::Core;
use serde_json::Value;
use std::{path::PathBuf, sync::Arc};
use tauri::{Emitter, Manager, State};

#[tauri::command]
async fn request(core: State<'_, Arc<Core>>, action: String, args: Value) -> Result<Value, String> {
    core.inner()
        .call(action, args)
        .await
        .map_err(|e| format!("{e:#}"))
}

#[tauri::command]
async fn scene(
    core: State<'_, Arc<Core>>,
    profile: String,
) -> Result<tauri::ipc::Response, String> {
    let service = core.inner().clone();
    tauri::async_runtime::spawn_blocking(move || service.scene(&profile))
        .await
        .map_err(|e| e.to_string())?
        .map(tauri::ipc::Response::new)
        .map_err(|e| format!("{e:#}"))
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            // Fit the complete hardware strip on common 768p laptops and scaled displays.
            if let Some(window) = app.get_webview_window("main")
                && let Ok(Some(monitor)) = window.current_monitor()
            {
                let work = monitor
                    .work_area()
                    .size
                    .to_logical::<f64>(monitor.scale_factor());
                if work.width < 1450. || work.height < 955. {
                    let _ = window.maximize();
                }
            }
            let home = std::env::var_os("ISLAND_HOME")
                .map(PathBuf::from)
                .unwrap_or(app.path().home_dir()?.join("Island Studio"));
            let portable = std::env::current_exe()?.parent().unwrap().join("studio");
            let resources = if portable.join("profiles").is_dir() {
                portable
            } else if cfg!(debug_assertions) {
                PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                    .parent()
                    .unwrap()
                    .to_owned()
            } else {
                app.path().resource_dir()?.join("studio")
            };
            let app_handle = app.handle().clone();
            let core = Core::new(
                home,
                resources,
                Arc::new(move |msg| {
                    let channel = if msg["channel"] == "terminal" {
                        "terminal-data"
                    } else {
                        "studio-event"
                    };
                    let _ = app_handle.emit(channel, &msg);
                }),
            )?;
            app.manage(core);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![request, scene])
        .on_window_event(|window, e| {
            if matches!(e, tauri::WindowEvent::Destroyed) {
                window.state::<Arc<Core>>().shutdown();
            }
        })
        .run(tauri::generate_context!())
        .expect("Unable to start Island Studio");
}
