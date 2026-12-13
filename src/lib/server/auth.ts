import crypto from "node:crypto";
import { getDb } from "@/lib/server/db";

export const ADMIN_COOKIE_NAME = "mm_admin_session";
export const POLL_COOKIE_NAME = "mm_poll_voted";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours max admin session lifetime

export interface SessionPayload {
  sub: string;
  role: "admin";
  iat: number;
  exp: number;
  jti: string;
  ver: string;
}

declare global {
  var __mmRuntimeEphemeralSecret: string | undefined;
  var __mmEphemeralPasswordSalt: string | undefined;
  var __mmEphemeralPasswordHash: string | undefined;
  var __mmCachedPlaintextRef: string | undefined;
}

function sha256Hex(value: string): string {
  return crypto.createHash("sha256").update(value, "utf8").digest("hex");
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function safeEqualText(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

/**
 * Resolves the HMAC-SHA256 signing key from SESSION_SECRET env var.
 * When absent, generates and persists a 256-bit CSPRNG key in SQLite server metadata
 * (zero static secrets hardcoded in source code).
 */
export function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }

  if (globalThis.__mmRuntimeEphemeralSecret) {
    return globalThis.__mmRuntimeEphemeralSecret;
  }

  try {
    const db = getDb();
    const row = db
      .prepare(
        "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'auth_runtime_key'",
      )
      .get() as { payload_json?: string } | undefined;
    if (row?.payload_json) {
      const parsed = JSON.parse(row.payload_json) as { secret?: string };
      if (parsed.secret && parsed.secret.length >= 32) {
        globalThis.__mmRuntimeEphemeralSecret = parsed.secret;
        return parsed.secret;
      }
    }
    const generated = crypto.randomBytes(32).toString("hex");
    db.prepare(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'auth_runtime_key', ?, ?)
       ON CONFLICT(locale, section) DO NOTHING`,
    ).run(JSON.stringify({ secret: generated }), new Date().toISOString());

    const stored = db
      .prepare(
        "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'auth_runtime_key'",
      )
      .get() as { payload_json?: string } | undefined;
    const resolved = stored?.payload_json
      ? (JSON.parse(stored.payload_json) as { secret?: string }).secret || generated
      : generated;
    globalThis.__mmRuntimeEphemeralSecret = resolved;
    return resolved;
  } catch {
    globalThis.__mmRuntimeEphemeralSecret = crypto.randomBytes(32).toString("hex");
    return globalThis.__mmRuntimeEphemeralSecret;
  }
}

/** Hashes a password with Node's OWASP-recommended memory-hard scrypt KDF. */
export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, Buffer.from(salt, "hex"), 64, { N: 16384, r: 8, p: 1 })
    .toString("hex");
  return `scrypt$${salt}$${derived}`;
}

/** Constant-time verification of password against scrypt$<salt>$<hex> hash. */
export function verifyPasswordScrypt(password: string, encodedHash: string): boolean {
  const parts = encodedHash.trim().split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, saltHex, hashHex] = parts;
  if (!/^[0-9a-f]{32}$/i.test(saltHex) || !/^[0-9a-f]{128}$/i.test(hashHex)) {
    return false;
  }
  try {
    const derived = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), 64, {
      N: 16384,
      r: 8,
      p: 1,
    });
    const expected = Buffer.from(hashHex, "hex");
    return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

/**
 * Computes active session version fingerprint so rotating password credentials or
 * incrementing ADMIN_SESSION_VERSION immediately revokes all existing sessions.
 */
export function getActiveSessionVersion(): string {
  const envVer = process.env.ADMIN_SESSION_VERSION?.trim() || "1";
  const credSource =
    process.env.ADMIN_PASSWORD_HASH?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    "unconfigured";
  return sha256Hex(`${envVer}:${credSource}`).slice(0, 16);
}

/** Returns whether admin credentials have been configured in server environment. */
export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD_HASH?.trim() || process.env.ADMIN_PASSWORD?.trim(),
  );
}

/** Returns whether admin TOTP 2FA is active via ADMIN_TOTP_SECRET. */
export function isAdminMfaConfigured(): boolean {
  return Boolean(process.env.ADMIN_TOTP_SECRET?.trim());
}

/** Decodes RFC 4648 Base32 secret cleanly for TOTP validation. */
function decodeBase32(base32: string): Buffer {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = base32.toUpperCase().replace(/[\s=-]+/g, "");
  let bits = "";
  for (const ch of clean) {
    const idx = alphabet.indexOf(ch);
    if (idx === -1) continue;
    bits += idx.toString(2).padStart(5, "0");
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(Number.parseInt(bits.slice(i, i + 8), 2));
  }
  return Buffer.from(bytes);
}

/** Verifies an RFC 6238 6-digit TOTP code against a Base32 shared secret (+/- 30s skew). */
export function verifyTotpCode(secretBase32: string, codeRaw: string): boolean {
  const code = codeRaw.replace(/\s+/g, "").trim();
  if (!/^\d{6}$/.test(code)) return false;
  const key = decodeBase32(secretBase32);
  if (key.length === 0) return false;

  const currentCounter = Math.floor(Date.now() / 1000 / 30);
  for (const delta of [-1, 0, 1]) {
    const counterBuf = Buffer.alloc(8);
    counterBuf.writeBigUInt64BE(BigInt(currentCounter + delta));
    const hmac = crypto.createHmac("sha1", key).update(counterBuf).digest();
    const offset = hmac[hmac.length - 1] & 0x0f;
    const binCode =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff);
    const otp = String(binCode % 1_000_000).padStart(6, "0");
    if (safeEqualText(otp, code)) {
      return true;
    }
  }
  return false;
}

export interface AdminCredentialCheckResult {
  configured: boolean;
  valid: boolean;
  mfaRequired?: boolean;
}

/** Validates admin username, scrypt-verified password, and optional TOTP MFA. */
export function verifyAdminCredentials(
  username: string,
  password: string,
  otpCode = "",
): AdminCredentialCheckResult {
  const configuredHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const configuredPlain = process.env.ADMIN_PASSWORD?.trim();
  if (!configuredHash && !configuredPlain) {
    return { configured: false, valid: false };
  }

  const expectedUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  const userMatches = safeEqualText(username.trim().toLowerCase(), expectedUser);

  let passwordMatches = false;
  if (configuredHash) {
    passwordMatches = verifyPasswordScrypt(password, configuredHash);
  } else if (configuredPlain) {
    // Derive in-memory salted scrypt digest for the environment secret on startup/change
    if (globalThis.__mmCachedPlaintextRef !== configuredPlain) {
      globalThis.__mmCachedPlaintextRef = configuredPlain;
      globalThis.__mmEphemeralPasswordHash = hashPasswordScrypt(configuredPlain);
    }
    passwordMatches = verifyPasswordScrypt(
      password,
      globalThis.__mmEphemeralPasswordHash || "",
    );
  }

  if (!userMatches || !passwordMatches) {
    return { configured: true, valid: false };
  }

  const totpSecret = process.env.ADMIN_TOTP_SECRET?.trim();
  if (totpSecret) {
    if (!otpCode.trim()) {
      return { configured: true, valid: false, mfaRequired: true };
    }
    if (!verifyTotpCode(totpSecret, otpCode)) {
      return { configured: true, valid: false, mfaRequired: true };
    }
  }

  return { configured: true, valid: true };
}

function signData(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");
}

/** Issues an HMAC-SHA256 signed admin session token with unique JTI & password version. */
export function createSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: username,
    role: "admin",
    iat: nowSec,
    exp: nowSec + SESSION_MAX_AGE_SECONDS,
    jti: crypto.randomBytes(16).toString("hex"),
    ver: getActiveSessionVersion(),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signData(encoded);
  return `${encoded}.${signature}`;
}

function isTokenRevoked(jti: string): boolean {
  if (!jti) return true;
  try {
    const nowSec = Math.floor(Date.now() / 1000);
    const db = getDb();
    db.prepare("DELETE FROM revoked_tokens WHERE expires_at < ?").run(nowSec);
    const hit = db
      .prepare("SELECT jti FROM revoked_tokens WHERE jti = ? LIMIT 1")
      .get(jti) as { jti?: string } | undefined;
    return Boolean(hit?.jti);
  } catch {
    return false;
  }
}

/** Revokes an existing session token JTI on logout until its expiration. */
export function revokeSessionToken(token: string | undefined): void {
  if (!token) return;
  const parts = token.split(".");
  if (parts.length !== 2) return;
  try {
    const parsed = JSON.parse(
      Buffer.from(parts[0], "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;
    if (parsed.jti && typeof parsed.exp === "number") {
      getDb()
        .prepare("INSERT OR IGNORE INTO revoked_tokens (jti, expires_at) VALUES (?, ?)")
        .run(parsed.jti, parsed.exp);
    }
  } catch {
    // ignore malformed logout token
  }
}

/** Verifies token signature, expiry, version, role, and revocation status. */
export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  const expectedSig = signData(encoded);
  if (!safeEqualText(signature, expectedSig)) return null;

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as SessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      !parsed.sub ||
      parsed.role !== "admin" ||
      !parsed.jti ||
      typeof parsed.exp !== "number" ||
      parsed.exp < nowSec ||
      parsed.ver !== getActiveSessionVersion()
    ) {
      return null;
    }
    if (isTokenRevoked(parsed.jti)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/** Parses HTTP Cookie header into a key/value map cleanly. */
export function parseCookies(request: Request): Record<string, string> {
  const cookieHeader = request.headers.get("cookie") || "";
  const out: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

export function getSessionFromRequest(request: Request): SessionPayload | null {
  const cookies = parseCookies(request);
  return verifySessionToken(cookies[ADMIN_COOKIE_NAME]);
}

export function getSessionMaxAgeSeconds(): number {
  return SESSION_MAX_AGE_SECONDS;
}
