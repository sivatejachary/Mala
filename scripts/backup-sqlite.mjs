#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const dbPath = path.resolve(
  process.env.MALAMAHANADU_DB_PATH ||
    path.join(process.cwd(), "data", "malamahanadu.sqlite"),
);

if (!fs.existsSync(dbPath)) {
  console.error(`Database file not found at ${dbPath}`);
  process.exit(1);
}

const backupDir = path.join(path.dirname(dbPath), "backups");
fs.mkdirSync(backupDir, { recursive: true });
try {
  fs.chmodSync(backupDir, 0o700);
} catch {
  // Windows ACL fallback
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupPath = path.join(backupDir, `malamahanadu-${stamp}.sqlite`);
const escapedBackupPath = backupPath.replace(/'/g, "''");

const sourceDb = new DatabaseSync(dbPath);
try {
  sourceDb.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  sourceDb.exec(`VACUUM INTO '${escapedBackupPath}';`);
} finally {
  sourceDb.close();
}

try {
  fs.chmodSync(backupPath, 0o600);
} catch {
  // Windows ACL fallback
}

// Verify backup integrity cleanly
const backupDb = new DatabaseSync(backupPath, { readOnly: true });
let integrityResult = "unknown";
let tableCounts = {};
try {
  const check = backupDb.prepare("PRAGMA integrity_check;").get();
  integrityResult = check ? String(Object.values(check)[0]) : "failed";

  const tables = backupDb
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
    .all();
  for (const row of tables) {
    const tableName = String(row.name);
    if (!/^[a-zA-Z0-9_]+$/.test(tableName)) continue;
    const cnt = backupDb.prepare(`SELECT COUNT(*) AS count FROM "${tableName}"`).get();
    tableCounts[tableName] = Number(cnt?.count ?? 0);
  }
} finally {
  backupDb.close();
}

const stat = fs.statSync(backupPath);
console.log(
  JSON.stringify(
    {
      status: integrityResult === "ok" ? "verified" : "failed",
      source: dbPath,
      backup: backupPath,
      sizeBytes: stat.size,
      integrityCheck: integrityResult,
      tableCounts,
    },
    null,
    2,
  ),
);

if (integrityResult !== "ok") {
  process.exit(1);
}
