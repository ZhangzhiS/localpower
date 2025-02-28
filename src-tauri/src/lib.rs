// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

mod db;
mod model;
mod modules;

// use crate::model::auth::UserInfo;
// use crate::modules::api;
use crate::db::migrations::get_migrations;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn get_machine_id() -> String {
    let machine_id = mid::get("mySecretKey").unwrap();
    machine_id.to_string()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    println!("Tauri application started");
    tauri::Builder::default()
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:./localPower.db", get_migrations())
                .build(),
        )
        .invoke_handler(tauri::generate_handler![greet, get_machine_id])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
