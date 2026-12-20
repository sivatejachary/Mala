import crypto from "node:crypto";
import { getDb, queryFast, withTransaction } from "@/lib/server/db";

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
  kind?: "env" | "db";
}

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production";
}

function isMfaEnforcedByEnv(): boolean {
  return process.env.ADMIN_REQUIRE_MFA?.trim().toLowerCase() === "true";
}

const SCRYPT_HASH_RE = /^scrypt[$:]([0-9a-f]{32})[$:]([0-9a-f]{128})$/i;

function isValidScryptHash(encodedHash: string | undefined): boolean {
  if (!encodedHash) return false;
  return SCRYPT_HASH_RE.test(encodedHash.trim());
}

export function isValidTotpSecret(secretBase32: string | undefined): boolean {
  if (!secretBase32) return false;
  const clean = secretBase32.toUpperCase().replace(/[\s=-]+/g, "");
  return clean.length >= 16 && /^[A-Z2-7]+$/.test(clean) && decodeBase32(clean).length >= 10;
}

declare global {
  var __mmRuntimeEphemeralSecret: string | undefined;
  var __mmEphemeralPasswordHash: string | undefined;
  var __mmCachedPlaintextRef: string | undefined;
  var __mmRevokedJtis: Set<string> | undefined;
}

const revokedJtiFallback =
  globalThis.__mmRevokedJtis ?? (globalThis.__mmRevokedJtis = new Set<string>());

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
 * In production, fails closed unless SESSION_SECRET (>= 32 chars) is explicitly configured.
 * In local dev/test mode, falls back cleanly to a persisted CSPRNG key.
 */
export async function getSessionSecret(): Promise<string> {
  const envSecret = process.env.SESSION_SECRET?.trim();
  const minLen = isProductionRuntime() ? 32 : 16;
  if (envSecret && envSecret.length >= minLen) {
    return envSecret;
  }

  if (isProductionRuntime()) {
    throw new Error("Mandatory SESSION_SECRET (>= 32 chars) is not configured.");
  }

  if (globalThis.__mmRuntimeEphemeralSecret) {
    return globalThis.__mmRuntimeEphemeralSecret;
  }

  try {
    const db = await getDb();
    const existing = await db.query<{ payload_json: string }>(
      "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'auth_runtime_key'",
    );
    const row = existing.rows[0];
    if (row?.payload_json) {
      const parsed = JSON.parse(row.payload_json) as { secret?: string };
      if (parsed.secret && parsed.secret.length >= 32) {
        globalThis.__mmRuntimeEphemeralSecret = parsed.secret;
        return parsed.secret;
      }
    }

    const generated = crypto.randomBytes(32).toString("hex");
    await db.query(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'auth_runtime_key', $1, $2)
       ON CONFLICT (locale, section) DO NOTHING`,
      [JSON.stringify({ secret: generated }), new Date().toISOString()],
    );

    const stored = await db.query<{ payload_json: string }>(
      "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'auth_runtime_key'",
    );
    const storedRow = stored.rows[0];
    const resolved = storedRow?.payload_json
      ? (JSON.parse(storedRow.payload_json) as { secret?: string }).secret || generated
      : generated;
    globalThis.__mmRuntimeEphemeralSecret = resolved;
    return resolved;
  } catch {
    globalThis.__mmRuntimeEphemeralSecret = crypto.randomBytes(32).toString("hex");
    return globalThis.__mmRuntimeEphemeralSecret;
  }
}

/** Hashes a password with Node's OWASP-recommended memory-hard scrypt KDF (dotenv-safe ':' delimiter). */
export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, Buffer.from(salt, "hex"), 64, { N: 16384, r: 8, p: 1 })
    .toString("hex");
  return `scrypt:${salt}:${derived}`;
}

/** Constant-time verification of password against scrypt$<salt>$<hex> or scrypt:<salt>:<hex>. */
export function verifyPasswordScrypt(password: string, encodedHash: string): boolean {
  const match = SCRYPT_HASH_RE.exec(encodedHash.trim());
  if (!match) return false;
  const [, saltHex, hashHex] = match;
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
  if (isProductionRuntime()) {
    const hash = process.env.ADMIN_PASSWORD_HASH?.trim();
    const secret = process.env.SESSION_SECRET?.trim() || "";
    const totp = process.env.ADMIN_TOTP_SECRET?.trim();
    if (!isValidScryptHash(hash) || secret.length < 32) {
      return false;
    }
    return !isMfaEnforcedByEnv() || isValidTotpSecret(totp);
  }
  return Boolean(
    process.env.ADMIN_PASSWORD_HASH?.trim() || process.env.ADMIN_PASSWORD?.trim(),
  );
}

/** Returns whether admin TOTP 2FA is active via valid Base32 secret. */
export function isAdminMfaConfigured(): boolean {
  return isValidTotpSecret(process.env.ADMIN_TOTP_SECRET?.trim());
}

/** Returns whether one-time admin MFA recovery code hashes are configured. */
export function hasAdminRecoveryCodesConfigured(): boolean {
  return parseConfiguredRecoveryHashes().length > 0;
}

export function getProductionSecurityPostureFlags(): {
  passwordHashConfigured: boolean;
  sessionSecretConfigured: boolean;
  mfaConfigured: boolean;
  recoveryCodesConfigured: boolean;
  mandatoryProductionConfigReady: boolean;
} {
  const passwordHashConfigured = isValidScryptHash(process.env.ADMIN_PASSWORD_HASH?.trim());
  const sessionSecretConfigured = Boolean(
    process.env.SESSION_SECRET?.trim() && process.env.SESSION_SECRET.trim().length >= 32,
  );
  const mfaConfigured = isAdminMfaConfigured();
  const recoveryCodesConfigured = hasAdminRecoveryCodesConfigured();
  return {
    passwordHashConfigured,
    sessionSecretConfigured,
    mfaConfigured,
    recoveryCodesConfigured,
    mandatoryProductionConfigReady:
      passwordHashConfigured &&
      sessionSecretConfigured &&
      (!isMfaEnforcedByEnv() || mfaConfigured),
  };
}

function normalizeRecoveryCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "").trim();
}

function parseConfiguredRecoveryHashes(): string[] {
  const raw = process.env.ADMIN_RECOVERY_CODES_HASHES?.trim();
  if (!raw) return [];
  return raw
    .split(/[,\s]+/)
    .map((h) => h.trim().toLowerCase())
    .filter((h) => /^[0-9a-f]{64}$/.test(h));
}

/**
 * Verifies and permanently burns one single-use recovery code inside a
 * PostgreSQL advisory-locked transaction so codes cannot be replayed.
 */
async function consumeRecoveryCode(rawCode: string): Promise<boolean> {
  const configured = parseConfiguredRecoveryHashes();
  if (configured.length === 0) return false;

  const clean = normalizeRecoveryCode(rawCode);
  if (clean.length < 8) return false;
  const digest = sha256Hex(clean);

  const matchedHash = configured.find((h) => safeEqualText(digest, h));
  if (!matchedHash) return false;

  try {
    return await withTransaction(async (client) => {
      await client.query("SELECT pg_advisory_xact_lock(23772002)");
      const res = await client.query<{ payload_json: string }>(
        "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'used_recovery_codes' LIMIT 1",
      );
      let usedHashes: string[] = [];
      if (res.rows[0]?.payload_json) {
        try {
          const parsed = JSON.parse(res.rows[0].payload_json) as { used?: unknown };
          if (Array.isArray(parsed.used)) {
            usedHashes = parsed.used.filter((v): v is string => typeof v === "string");
          }
        } catch {
          usedHashes = [];
        }
      }
      if (usedHashes.includes(matchedHash)) {
        return false;
      }
      const nextUsed = [...usedHashes, matchedHash];
      await client.query(
        `INSERT INTO site_content (locale, section, payload_json, updated_at)
         VALUES ('global', 'used_recovery_codes', $1, $2)
         ON CONFLICT (locale, section)
         DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
        [JSON.stringify({ used: nextUsed }), new Date().toISOString()],
      );
      return true;
    });
  } catch {
    // Fail closed if recovery-code burn state cannot be persisted cleanly
    return false;
  }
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

function matchTotpWindowStep(secretBase32: string, codeRaw: string): number | null {
  const code = codeRaw.replace(/\s+/g, "").trim();
  if (!/^\d{6}$/.test(code)) return null;
  const key = decodeBase32(secretBase32);
  if (key.length < 10) return null;

  const currentCounter = Math.floor(Date.now() / 1000 / 30);
  for (const delta of [-1, 0, 1]) {
    const step = currentCounter + delta;
    const counterBuf = Buffer.alloc(8);
    counterBuf.writeBigUInt64BE(BigInt(step));
    const hmac = crypto.createHmac("sha1", key).update(counterBuf).digest();
    const offset = hmac[hmac.length - 1] & 0x0f;
    const binCode =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff);
    const otp = String(binCode % 1_000_000).padStart(6, "0");
    if (safeEqualText(otp, code)) {
      return step;
    }
  }
  return null;
}

/** Verifies an RFC 6238 6-digit TOTP code against a Base32 shared secret (+/- 30s skew). */
export function verifyTotpCode(secretBase32: string, codeRaw: string): boolean {
  return matchTotpWindowStep(secretBase32, codeRaw) !== null;
}

/**
 * Verifies a 6-digit TOTP code and atomically marks its time step and digest consumed
 * in PostgreSQL under an advisory lock so previously used OTPs cannot be replayed.
 */
export async function verifyAndConsumeTotpCode(
  secretBase32: string,
  codeRaw: string,
): Promise<boolean> {
  const matchedStep = matchTotpWindowStep(secretBase32, codeRaw);
  if (matchedStep === null) return false;

  const cleanCode = codeRaw.replace(/\s+/g, "").trim();
  const codeDigest = sha256Hex(`${matchedStep}:${cleanCode}`);
  const currentCounter = Math.floor(Date.now() / 1000 / 30);

  try {
    return await withTransaction(async (client) => {
      await client.query("SELECT pg_advisory_xact_lock(23772003)");
      const res = await client.query<{ payload_json: string }>(
        "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'used_totp_codes' LIMIT 1",
      );

      let lastStep = -1;
      let usedEntries: Array<{ step: number; digest: string }> = [];
      if (res.rows[0]?.payload_json) {
        try {
          const parsed = JSON.parse(res.rows[0].payload_json) as {
            lastStep?: unknown;
            tokens?: unknown;
          };
          if (typeof parsed.lastStep === "number" && Number.isFinite(parsed.lastStep)) {
            lastStep = parsed.lastStep;
          }
          if (Array.isArray(parsed.tokens)) {
            usedEntries = parsed.tokens.filter(
              (t): t is { step: number; digest: string } =>
                Boolean(
                  t &&
                    typeof t === "object" &&
                    typeof (t as { step?: unknown }).step === "number" &&
                    typeof (t as { digest?: unknown }).digest === "string",
                ),
            );
          }
        } catch {
          lastStep = -1;
          usedEntries = [];
        }
      }

      if (
        matchedStep <= lastStep ||
        usedEntries.some(
          (entry) => entry.step === matchedStep || safeEqualText(entry.digest, codeDigest),
        )
      ) {
        return false;
      }

      const pruned = usedEntries.filter((entry) => entry.step >= currentCounter - 3);
      pruned.push({ step: matchedStep, digest: codeDigest });

      await client.query(
        `INSERT INTO site_content (locale, section, payload_json, updated_at)
         VALUES ('global', 'used_totp_codes', $1, $2)
         ON CONFLICT (locale, section)
         DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
        [
          JSON.stringify({
            lastStep: Math.max(lastStep, matchedStep),
            tokens: pruned.slice(-20),
          }),
          new Date().toISOString(),
        ],
      );
      return true;
    });
  } catch {
    return false;
  }
}

export interface AdminCredentialCheckResult {
  configured: boolean;
  valid: boolean;
  mfaRequired?: boolean;
  usedRecoveryCode?: boolean;
}

interface AdminUserRow {
  id: string;
  username: string;
  password_hash: string;
  role: string;
  is_active: boolean;
  session_version: number;
  totp_secret: string;
}

async function findAdminUserByUsername(
  username: string,
): Promise<AdminUserRow | null> {
  const clean = username.trim().toLowerCase();
  if (!clean) return null;
  const rows = await queryFast<AdminUserRow>(
    `SELECT id, username, password_hash, role, is_active, session_version, totp_secret
     FROM admin_users
     WHERE LOWER(username) = $1
     LIMIT 1`,
    [clean],
  );
  return rows[0] ?? null;
}

/** Returns the count of active database-backed admin accounts. */
export async function countActiveDatabaseAdmins(): Promise<number> {
  try {
    const rows = await queryFast<{ count: string }>(
      "SELECT COUNT(*)::text AS count FROM admin_users WHERE is_active = TRUE AND role = 'admin'",
    );
    return Number(rows[0]?.count ?? 0);
  } catch {
    return 0;
  }
}

/** Records the most recent successful sign-in timestamp for a database admin user. */
export async function recordAdminLastLogin(username: string): Promise<void> {
  const clean = username.trim().toLowerCase();
  if (!clean) return;
  try {
    await queryFast(
      `UPDATE admin_users
       SET last_login_at = $1, updated_at = $1
       WHERE LOWER(username) = $2`,
      [new Date().toISOString(), clean],
    );
  } catch {
    // Non-fatal: do not fail sign-in if audit timestamp update fails
  }
}

function computeDbSessionVersion(user: AdminUserRow): string {
  const envVer = process.env.ADMIN_SESSION_VERSION?.trim() || "1";
  return sha256Hex(
    `${envVer}:db:${user.id}:${user.session_version}:${user.password_hash}`,
  ).slice(0, 16);
}

async function resolveActiveSessionVersion(
  username: string,
): Promise<string | null> {
  const clean = username.trim().toLowerCase();
  if (!clean) return null;

  try {
    const dbUser = await findAdminUserByUsername(clean);
    if (dbUser) {
      if (!dbUser.is_active || dbUser.role !== "admin") {
        return null;
      }
      return computeDbSessionVersion(dbUser);
    }
  } catch {
    return null;
  }

  const expectedEnvUser = (
    process.env.ADMIN_USERNAME?.trim() || "admin"
  ).toLowerCase();
  if (isAdminAuthConfigured() && safeEqualText(clean, expectedEnvUser)) {
    return getActiveSessionVersion();
  }
  return null;
}

function checkBaseAdminCredentials(
  username: string,
  password: string,
): { configured: boolean; baseValid: boolean } {
  const configuredHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const configuredPlain = isProductionRuntime()
    ? undefined
    : process.env.ADMIN_PASSWORD?.trim();

  if (isProductionRuntime()) {
    const secret = process.env.SESSION_SECRET?.trim() || "";
    const totp = process.env.ADMIN_TOTP_SECRET?.trim();
    if (!isValidScryptHash(configuredHash) || secret.length < 32) {
      return { configured: false, baseValid: false };
    }
    if (isMfaEnforcedByEnv() && !isValidTotpSecret(totp)) {
      return { configured: false, baseValid: false };
    }
  } else if (!configuredHash && !configuredPlain) {
    return { configured: false, baseValid: false };
  }

  const expectedUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  const userMatches = safeEqualText(username.trim().toLowerCase(), expectedUser);

  let passwordMatches = false;
  if (configuredHash && isValidScryptHash(configuredHash)) {
    passwordMatches = verifyPasswordScrypt(password, configuredHash);
  } else if (configuredPlain) {
    if (globalThis.__mmCachedPlaintextRef !== configuredPlain) {
      globalThis.__mmCachedPlaintextRef = configuredPlain;
      globalThis.__mmEphemeralPasswordHash = hashPasswordScrypt(configuredPlain);
    }
    passwordMatches = verifyPasswordScrypt(
      password,
      globalThis.__mmEphemeralPasswordHash || "",
    );
  }

  return {
    configured: true,
    baseValid: userMatches && passwordMatches,
  };
}

async function verifyMfaStep(
  totpSecretRaw: string | undefined,
  otpCode: string,
): Promise<AdminCredentialCheckResult> {
  const totpSecret = totpSecretRaw?.trim();
  if (!isValidTotpSecret(totpSecret)) {
    if (isProductionRuntime() && isMfaEnforcedByEnv()) {
      return { configured: false, valid: false };
    }
    return { configured: true, valid: true };
  }
  const trimmedOtp = otpCode.trim();
  if (!trimmedOtp) {
    return { configured: true, valid: false, mfaRequired: true };
  }
  if (await verifyAndConsumeTotpCode(totpSecret!, trimmedOtp)) {
    return { configured: true, valid: true, usedRecoveryCode: false };
  }
  if (await consumeRecoveryCode(trimmedOtp)) {
    return { configured: true, valid: true, usedRecoveryCode: true };
  }
  return { configured: true, valid: false, mfaRequired: true };
}

/** Validates admin username, scrypt-verified password (database first, env fallback), and TOTP MFA when configured or required by policy. */
export async function verifyAdminCredentialsWithRecovery(
  username: string,
  password: string,
  otpCode = "",
): Promise<AdminCredentialCheckResult> {
  const cleanUser = username.trim().toLowerCase();
  if (isProductionRuntime()) {
    const secret = process.env.SESSION_SECRET?.trim() || "";
    if (secret.length < 32) {
      return { configured: false, valid: false };
    }
  }

  let dbUser: AdminUserRow | null = null;
  let dbReachable = true;

  try {
    dbUser = await findAdminUserByUsername(cleanUser);
  } catch {
    dbReachable = false;
  }

  if (dbUser) {
    if (!dbUser.is_active || dbUser.role !== "admin") {
      return { configured: true, valid: false };
    }
    const resolvedTotp = dbUser.totp_secret?.trim() || process.env.ADMIN_TOTP_SECRET;
    if (isProductionRuntime() && isMfaEnforcedByEnv() && !isValidTotpSecret(resolvedTotp)) {
      return { configured: false, valid: false };
    }
    const passwordMatches = verifyPasswordScrypt(password, dbUser.password_hash);
    if (!passwordMatches) {
      return { configured: true, valid: false };
    }
    return verifyMfaStep(resolvedTotp, otpCode);
  }

  const base = checkBaseAdminCredentials(username, password);
  if (!base.configured) {
    const hasDbAdmins = dbReachable ? (await countActiveDatabaseAdmins()) > 0 : false;
    return {
      configured: hasDbAdmins,
      valid: false,
    };
  }
  if (!base.baseValid) {
    return { configured: true, valid: false };
  }

  return verifyMfaStep(process.env.ADMIN_TOTP_SECRET, otpCode);
}

/** Synchronous credential + TOTP verification helper. */
export function verifyAdminCredentials(
  username: string,
  password: string,
  otpCode = "",
): AdminCredentialCheckResult {
  const base = checkBaseAdminCredentials(username, password);
  if (!base.configured) {
    return { configured: false, valid: false };
  }
  if (!base.baseValid) {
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

async function signData(encodedPayload: string): Promise<string> {
  const secret = await getSessionSecret();
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

/** Issues an HMAC-SHA256 signed admin session token with unique JTI & password version. */
export async function createSessionToken(username: string): Promise<string> {
  const cleanUser = username.trim().toLowerCase();
  const dbUser = await findAdminUserByUsername(cleanUser).catch(() => null);
  const ver = await resolveActiveSessionVersion(cleanUser);
  if (!ver) {
    throw new Error("Cannot issue session token for inactive or unknown admin user.");
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: cleanUser,
    role: "admin",
    iat: nowSec,
    exp: nowSec + SESSION_MAX_AGE_SECONDS,
    jti: crypto.randomBytes(16).toString("hex"),
    ver,
    kind: dbUser ? "db" : "env",
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = await signData(encoded);
  return `${encoded}.${signature}`;
}

async function isTokenRevoked(jti: string): Promise<boolean> {
  if (!jti) return true;
  if (revokedJtiFallback.has(jti)) return true;
  try {
    const nowSec = Math.floor(Date.now() / 1000);
    const db = await getDb();
    await db.query("DELETE FROM revoked_tokens WHERE expires_at < $1", [nowSec]);
    const hit = await db.query<{ jti: string }>(
      "SELECT jti FROM revoked_tokens WHERE jti = $1 LIMIT 1",
      [jti],
    );
    return (hit.rowCount ?? 0) > 0;
  } catch {
    // Fail closed if revocation store cannot be verified.
    return true;
  }
}

/** Revokes an existing session token JTI on logout until its expiration. */
export async function revokeSessionToken(token: string | undefined): Promise<void> {
  if (!token) return;
  const parts = token.split(".");
  if (parts.length !== 2) return;
  try {
    const parsed = JSON.parse(
      Buffer.from(parts[0], "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;
    if (parsed.jti && typeof parsed.exp === "number") {
      if (revokedJtiFallback.size > 1000) revokedJtiFallback.clear();
      revokedJtiFallback.add(parsed.jti);
      const db = await getDb();
      await db.query(
        `INSERT INTO revoked_tokens (jti, expires_at)
         VALUES ($1, $2)
         ON CONFLICT (jti) DO NOTHING`,
        [parsed.jti, parsed.exp],
      );
    }
  } catch {
    // ignore malformed logout token
  }
}

/** Verifies token signature, expiry, version, role, and revocation status. */
export async function verifySessionToken(
  token: string | undefined,
): Promise<SessionPayload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  const expectedSig = await signData(encoded);
  if (!safeEqualText(signature, expectedSig)) return null;

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as SessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      !parsed.sub ||
      parsed.role !== "admin" ||
      !parsed.jti ||
      !parsed.ver ||
      typeof parsed.exp !== "number" ||
      parsed.exp < nowSec
    ) {
      return null;
    }
    const expectedVer = await resolveActiveSessionVersion(parsed.sub);
    if (!expectedVer || !safeEqualText(parsed.ver, expectedVer)) {
      return null;
    }
    if (await isTokenRevoked(parsed.jti)) {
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

export async function getSessionFromRequest(
  request: Request,
): Promise<SessionPayload | null> {
  const cookies = parseCookies(request);
  return verifySessionToken(cookies[ADMIN_COOKIE_NAME]);
}

export function getSessionMaxAgeSeconds(): number {
  return SESSION_MAX_AGE_SECONDS;
}

/** Signs a poll vote cookie payload with HMAC-SHA256 to prevent cookie tampering. */
export async function signPollVoteCookie(
  pollVersion: number | string,
  optionId: string,
): Promise<string> {
  const payload = `${pollVersion}:${optionId}`;
  const sig = await signData(`poll:${payload}`);
  return `${payload}.${sig}`;
}

/** Verifies signed (or legacy) poll vote cookie tokens against the active poll version. */
export async function verifyPollVoteCookie(
  rawCookie: string | undefined,
  pollVersionRaw: number | string | undefined,
  validOptionIds: Set<string>,
): Promise<string | null> {
  if (!rawCookie) return null;
  const pollVersion = String(pollVersionRaw ?? 1);

  const dotIdx = rawCookie.lastIndexOf(".");
  if (dotIdx > 0) {
    const payload = rawCookie.slice(0, dotIdx);
    const sig = rawCookie.slice(dotIdx + 1);
    const expectedSig = await signData(`poll:${payload}`);
    if (!safeEqualText(sig, expectedSig)) {
      return null;
    }
    const colonIdx = payload.indexOf(":");
    if (colonIdx <= 0) return null;
    if (payload.slice(0, colonIdx) !== pollVersion) return null;
    const optionId = payload.slice(colonIdx + 1);
    return validOptionIds.has(optionId) ? optionId : null;
  }

  if (rawCookie.includes(":")) {
    const colonIdx = rawCookie.indexOf(":");
    if (rawCookie.slice(0, colonIdx) !== pollVersion) return null;
    const optionId = rawCookie.slice(colonIdx + 1);
    return validOptionIds.has(optionId) ? optionId : null;
  }

  return null;
}
