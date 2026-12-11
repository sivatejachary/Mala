import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "mm_admin_session";
export const POLL_COOKIE_NAME = "mm_poll_voted";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

interface SessionPayload {
  sub: string;
  iat: number;
  exp: number;
}

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    "mm-portal-2377-1997-local-signing-key-change-in-production"
  );
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function safeEqualText(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function signData(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");
}

/** Validates admin credentials against environment overrides or local defaults. */
export function verifyAdminCredentials(
  username: string,
  password: string,
): boolean {
  const expectedUser = (process.env.ADMIN_USERNAME || "admin").toLowerCase();
  const expectedPass = process.env.ADMIN_PASSWORD || "malamahanadu2026";
  return (
    safeEqualText(username.trim().toLowerCase(), expectedUser) &&
    safeEqualText(password.trim(), expectedPass)
  );
}

/** Issues an HMAC-SHA256 signed stateless admin session token. */
export function createSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: username,
    iat: nowSec,
    exp: nowSec + SESSION_MAX_AGE_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signData(encoded);
  return `${encoded}.${signature}`;
}

/** Verifies token signature and expiry; returns session claims or null. */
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
    if (!parsed.sub || typeof parsed.exp !== "number" || parsed.exp < nowSec) {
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
