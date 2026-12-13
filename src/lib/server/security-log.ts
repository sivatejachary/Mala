import crypto from "node:crypto";
import { getDb } from "@/lib/server/db";

export type SecurityEventType =
  | "AUTH_SUCCESS"
  | "AUTH_FAILURE"
  | "AUTH_LOCKOUT"
  | "AUTH_MFA_REQUIRED"
  | "AUTH_MFA_RECOVERY_USED"
  | "AUTH_UNCONFIGURED"
  | "AUTH_LOGOUT"
  | "UNAUTHORIZED_ACCESS"
  | "CSRF_BLOCKED"
  | "RATE_LIMIT_EXCEEDED"
  | "SCRAPING_BOT_BLOCKED"
  | "PATH_PROBE_BLOCKED"
  | "HOTLINK_BLOCKED"
  | "UPLOAD_REJECTED"
  | "PAYLOAD_TOO_LARGE"
  | "ADMIN_ACTION"
  | "INVALID_TOKEN";

export type SecuritySeverity = "info" | "warn" | "high" | "critical";

export interface SecurityEventEntry {
  id: number;
  eventType: SecurityEventType;
  severity: SecuritySeverity;
  route: string;
  ipHash: string;
  detail: string;
  createdAt: string;
}

/** Extracts the client IP safely from edge/proxy headers without trusting arbitrary arrays. */
export function getClientIp(request: Request): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp.slice(0, 64);
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded.slice(0, 64);
  return "127.0.0.1";
}

/** Produces a non-reversible truncated hash of a client IP for privacy-safe correlation. */
export function hashClientIp(ip: string): string {
  const salt = process.env.SESSION_SECRET || "mm-ip-privacy-salt";
  return crypto
    .createHmac("sha256", salt)
    .update(ip || "unknown")
    .digest("hex")
    .slice(0, 14);
}

function sanitizeDetail(text: string): string {
  return text.replace(/[\r\n\t]+/g, " ").trim().slice(0, 220);
}

/**
 * Records a structured security event into server logs and the PostgreSQL audit trail.
 * Never logs passwords, tokens, Aadhaar numbers, emails, or personal identifiers.
 */
export async function logSecurityEvent(input: {
  eventType: SecurityEventType;
  severity: SecuritySeverity;
  route: string;
  request?: Request;
  ip?: string;
  detail: string;
}): Promise<void> {
  const ip = input.ip ?? (input.request ? getClientIp(input.request) : "internal");
  const ipHash = hashClientIp(ip);
  const createdAt = new Date().toISOString();
  const detail = sanitizeDetail(input.detail);

  const structuredLine = JSON.stringify({
    tag:
      input.severity === "critical" || input.severity === "high"
        ? "SECURITY_ALERT"
        : "SECURITY_EVENT",
    eventType: input.eventType,
    severity: input.severity,
    route: input.route,
    ipHash,
    detail,
    createdAt,
  });

  if (input.severity === "critical" || input.severity === "high" || input.severity === "warn") {
    console.warn(structuredLine);
  }

  try {
    const db = await getDb();
    await db.query(
      `INSERT INTO security_events (event_type, severity, route, ip_hash, detail, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        input.eventType,
        input.severity,
        input.route.slice(0, 120),
        ipHash,
        detail,
        createdAt,
      ],
    );

    // Keep bounded audit table to prevent unbounded storage growth.
    await db.query(`
      DELETE FROM security_events
      WHERE id NOT IN (SELECT id FROM security_events ORDER BY id DESC LIMIT 500)
    `);
  } catch {
    // Do not break application flow if audit logging fails transiently.
  }
}

export async function listRecentSecurityEvents(
  limit = 50,
): Promise<SecurityEventEntry[]> {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const db = await getDb();
  const res = await db.query<{
    id: string;
    event_type: SecurityEventType;
    severity: SecuritySeverity;
    route: string;
    ip_hash: string;
    detail: string;
    created_at: string;
  }>(
    `SELECT id::text, event_type, severity, route, ip_hash, detail, created_at
     FROM security_events
     ORDER BY id DESC
     LIMIT $1`,
    [safeLimit],
  );

  return res.rows.map((r) => ({
    id: Number(r.id),
    eventType: r.event_type,
    severity: r.severity,
    route: r.route,
    ipHash: r.ip_hash,
    detail: r.detail,
    createdAt: r.created_at,
  }));
}
