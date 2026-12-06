use chrono::{DateTime, Utc};
use serde::Serialize;
use std::io;
use std::path::Path;
use tokio::fs::{self, OpenOptions};
use tokio::io::AsyncWriteExt;
use uuid::Uuid;

#[derive(Debug, Serialize)]
pub struct StoredRecord<'a, T> {
    pub protocol: &'a str,
    pub submitted_at: DateTime<Utc>,
    pub payload: &'a T,
}

/// Generates a short uppercase protocol identifier like `WMC-INS-A1B2C3`.
pub fn generate_protocol(prefix: &str) -> String {
    let raw = Uuid::new_v4().simple().to_string();
    let short = &raw[..6].to_uppercase();
    format!("WMC-{prefix}-{short}")
}

/// Appends a serialized submission record as a single JSON line to `path`.
pub async fn append_jsonl<T: Serialize>(
    path: &Path,
    protocol: &str,
    payload: &T,
) -> io::Result<()> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).await?;
    }

    let record = StoredRecord {
        protocol,
        submitted_at: Utc::now(),
        payload,
    };

    let mut line = serde_json::to_string(&record)
        .map_err(|err| io::Error::new(io::ErrorKind::InvalidData, err))?;
    line.push('\n');

    let mut file = OpenOptions::new()
        .create(true)
        .append(true)
        .open(path)
        .await?;
    file.write_all(line.as_bytes()).await?;
    file.flush().await?;

    Ok(())
}
