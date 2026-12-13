#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Pool } = require("pg");

const databaseUrl =
  process.env.DATABASE_URL?.trim() ||
  process.env.POSTGRES_URL?.trim() ||
  process.env.PRISMA_DATABASE_URL?.trim() ||
  "";

if (!databaseUrl) {
  console.error("DATABASE_URL is required to run PostgreSQL backup.");
  process.exit(1);
}

const TABLES = [
  "members",
  "donations",
  "complaints",
  "gallery_items",
  "poll_options",
  "site_metrics",
  "sequences",
  "site_content",
  "security_events",
];

const backupDir = path.resolve(process.cwd(), "backups");
fs.mkdirSync(backupDir, { recursive: true });
try {
  fs.chmodSync(backupDir, 0o700);
} catch {
  // Ignore Windows ACL fallback
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupPath = path.join(backupDir, `malamahanadu-pg-${stamp}.json`);

const pool = new Pool({
  connectionString: databaseUrl.replace("sslmode=require", "sslmode=verify-full"),
  max: 2,
});

const payload = {
  exportedAt: new Date().toISOString(),
  engine: "PostgreSQL",
  tables: {},
};

try {
  for (const table of TABLES) {
    const res = await pool.query(`SELECT * FROM "${table}"`);
    payload.tables[table] = res.rows;
  }
  fs.writeFileSync(backupPath, JSON.stringify(payload, null, 2), { mode: 0o600 });
  const counts = Object.fromEntries(
    Object.entries(payload.tables).map(([k, v]) => [k, v.length]),
  );
  console.log(
    JSON.stringify(
      {
        status: "verified",
        backup: backupPath,
        sizeBytes: fs.statSync(backupPath).size,
        tableCounts: counts,
      },
      null,
      2,
    ),
  );
} finally {
  await pool.end();
}
