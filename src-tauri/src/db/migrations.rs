use tauri_plugin_sql::{Migration, MigrationKind};

pub fn get_migrations() -> Vec<Migration> {
    vec![
        Migration {
            version: 1,
            description: "initial",
            sql: "CREATE TABLE IF NOT EXISTS browser (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                fingerprint TEXT,
                proxy_ip TEXT,
                group_name TEXT,
                extensions TEXT,
                update_time INTEGER
            );",
            kind: MigrationKind::Up,
        },
    ]
}

