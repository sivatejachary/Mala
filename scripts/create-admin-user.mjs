#!/usr/bin/env node
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Pool } = require("pg");

function hashPasswordScrypt(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, Buffer.from(salt, "hex"), 64, {
      N: 16384,
      r: 8,
      p: 1,
    })
    .toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function normalizeDatabaseUrl(rawUrl) {
  let isLocalHost = false;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    isLocalHost = host === "localhost" || host === "127.0.0.1" || host === "::1";
    const sslMode = parsed.searchParams.get("sslmode")?.toLowerCase();
    if (!isLocalHost && sslMode === "require") {
      parsed.searchParams.set("sslmode", "verify-full");
      return { connectionString: parsed.toString(), isLocalHost };
    }
  } catch {
    // Keep original connection string if URL parsing fails
  }
  return { connectionString: rawUrl, isLocalHost };
}

const args = process.argv.slice(2);
const userArg = args.find((a) => a.startsWith("--username="));
const passArg = args.find((a) => a.startsWith("--password="));

const rawUsername =
  (userArg ? userArg.slice("--username=".length) : "") ||
  process.env.ADMIN_USER_ID ||
  "";
const rawPassword =
  (passArg ? passArg.slice("--password=".length) : "") ||
  process.env.ADMIN_USER_PASSWORD ||
  "";

const username = rawUsername.trim().toLowerCase();
if (!username || !/^[a-z0-9._-]{3,80}$/.test(username)) {
  console.error(
    "Valid --username (or ADMIN_USER_ID) is required (3-80 chars: a-z, 0-9, ., _, -).",
  );
  process.exit(1);
}
if (!rawPassword || rawPassword.length < 8) {
  console.error(
    "Valid --password (or ADMIN_USER_PASSWORD) of at least 8 characters is required.",
  );
  process.exit(1);
}

const databaseUrl =
  process.env.DATABASE_URL?.trim() ||
  process.env.POSTGRES_URL?.trim() ||
  process.env.PRISMA_DATABASE_URL?.trim() ||
  "";

if (!databaseUrl) {
  console.error("DATABASE_URL environment variable is required.");
  process.exit(1);
}

const { connectionString, isLocalHost } = normalizeDatabaseUrl(databaseUrl);
const stagingSchema = process.env.PG_STAGING_SCHEMA?.trim();
const pool = new Pool({
  connectionString,
  ssl: isLocalHost ? false : { rejectUnauthorized: true },
  max: 2,
  connectionTimeoutMillis: 15_000,
  ...(stagingSchema && /^[a-zA-Z_][a-zA-Z0-9_]{1,40}$/.test(stagingSchema)
    ? { options: `-c search_path=${stagingSchema}` }
    : {}),
});

async function withRetry(fn, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const code = String(err?.code || "");
      const msg = String(err?.message || "");
      const transient =
        code === "ECONNRESET" ||
        code === "ETIMEDOUT" ||
        msg.includes("ECONNRESET") ||
        msg.includes("Connection terminated unexpectedly");
      if (!transient || i === attempts - 1) throw err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw lastErr;
}

try {
  await withRetry(() =>
    pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id TEXT PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'admin',
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        session_version INTEGER NOT NULL DEFAULT 1,
        totp_secret TEXT NOT NULL DEFAULT '',
        last_login_at TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_users_username_lower
        ON admin_users(LOWER(username));
    `),
  );

  const nowIso = new Date().toISOString();
  const id = `adm_${crypto.randomBytes(8).toString("hex")}`;
  const passwordHash = hashPasswordScrypt(rawPassword);

  const res = await withRetry(() =>
    pool.query(
      `INSERT INTO admin_users (
         id, username, password_hash, role, is_active, session_version,
         totp_secret, last_login_at, created_at, updated_at
       ) VALUES ($1, $2, $3, 'admin', TRUE, 1, '', '', $4, $4)
       ON CONFLICT (LOWER(username)) DO UPDATE SET
         password_hash = EXCLUDED.password_hash,
         role = 'admin',
         is_active = TRUE,
         session_version = admin_users.session_version + 1,
         updated_at = EXCLUDED.updated_at
       RETURNING id, username, role, is_active, session_version, created_at, updated_at`,
      [id, username, passwordHash, nowIso],
    ),
  );

  // Mark schema migration ready if site_metrics already exists
  await pool
    .query(
      `INSERT INTO site_metrics (key, value) VALUES ('admin_users_schema_v1', 1)
       ON CONFLICT (key) DO UPDATE SET value = 1`,
    )
    .catch(() => {});

  const row = res.rows[0];
  console.log(
    JSON.stringify(
      {
        status: "ok",
        adminUser: {
          id: row.id,
          username: row.username,
          role: row.role,
          isActive: row.is_active,
          sessionVersion: row.session_version,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        },
      },
      null,
      2,
    ),
  );
} finally {
  await pool.end();
}
