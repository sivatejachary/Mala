import { getDb } from "@/lib/server/db";
import { getClientIp, hashClientIp, logSecurityEvent } from "@/lib/server/security-log";

export interface RateLimitPolicy {
  name: string;
  maxAttempts: number;
  windowMs: number;
  blockDurationMs: number;
}

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
  blockedUntil: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();

function pruneMemoryBuckets(now: number): void {
  if (memoryBuckets.size < 1000) return;
  for (const [k, v] of memoryBuckets.entries()) {
    if (v.resetAt <= now && v.blockedUntil <= now) {
      memoryBuckets.delete(k);
    }
  }
}

/**
 * Checks and consumes a rate-limit token using both in-memory tracking and SQLite
 * storage so temporary abusive traffic cools down without permanently banning IPs.
 */
export function consumeRateLimit(
  request: Request,
  policy: RateLimitPolicy,
  subjectKey = "",
): RateLimitDecision {
  const now = Date.now();
  const ipHash = hashClientIp(getClientIp(request));
  const compositeKey = subjectKey
    ? `${policy.name}:${ipHash}:${subjectKey.toLowerCase().slice(0, 64)}`
    : `${policy.name}:${ipHash}`;

  pruneMemoryBuckets(now);

  try {
    const db = getDb();
    const row = db
      .prepare("SELECT count, reset_at, blocked_until FROM rate_limits WHERE bucket_key = ?")
      .get(compositeKey) as
      | { count: number; reset_at: number; blocked_until: number }
      | undefined;

    if (row && Number(row.blocked_until) > now) {
      const retryAfterSec = Math.max(1, Math.ceil((Number(row.blocked_until) - now) / 1000));
      return { allowed: false, remaining: 0, retryAfterSec };
    }

    const expired = !row || Number(row.reset_at) <= now;
    const nextCount = expired ? 1 : Number(row.count) + 1;
    const resetAt = expired ? now + policy.windowMs : Number(row.reset_at);

    if (nextCount > policy.maxAttempts) {
      const blockedUntil = now + policy.blockDurationMs;
      db.prepare(
        `INSERT INTO rate_limits (bucket_key, count, reset_at, blocked_until)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(bucket_key) DO UPDATE SET
           count = excluded.count,
           reset_at = excluded.reset_at,
           blocked_until = excluded.blocked_until`,
      ).run(compositeKey, nextCount, resetAt, blockedUntil);

      const route = new URL(request.url).pathname;
      logSecurityEvent({
        eventType: "RATE_LIMIT_EXCEEDED",
        severity: policy.name.includes("auth") ? "high" : "warn",
        route,
        request,
        detail: `Rate limit triggered for ${policy.name}`,
      });

      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.max(1, Math.ceil(policy.blockDurationMs / 1000)),
      };
    }

    db.prepare(
      `INSERT INTO rate_limits (bucket_key, count, reset_at, blocked_until)
       VALUES (?, ?, ?, 0)
       ON CONFLICT(bucket_key) DO UPDATE SET
         count = excluded.count,
         reset_at = excluded.reset_at,
         blocked_until = 0`,
    ).run(compositeKey, nextCount, resetAt);

    return {
      allowed: true,
      remaining: Math.max(0, policy.maxAttempts - nextCount),
      retryAfterSec: 0,
    };
  } catch {
    // Fallback to in-memory bucket if DB cannot write
    const existing = memoryBuckets.get(compositeKey);
    if (existing && existing.blockedUntil > now) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.max(1, Math.ceil((existing.blockedUntil - now) / 1000)),
      };
    }
    const expired = !existing || existing.resetAt <= now;
    const nextCount = expired ? 1 : existing.count + 1;
    const resetAt = expired ? now + policy.windowMs : existing.resetAt;
    if (nextCount > policy.maxAttempts) {
      memoryBuckets.set(compositeKey, {
        count: nextCount,
        resetAt,
        blockedUntil: now + policy.blockDurationMs,
      });
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.max(1, Math.ceil(policy.blockDurationMs / 1000)),
      };
    }
    memoryBuckets.set(compositeKey, { count: nextCount, resetAt, blockedUntil: 0 });
    return {
      allowed: true,
      remaining: Math.max(0, policy.maxAttempts - nextCount),
      retryAfterSec: 0,
    };
  }
}

/**
 * Checks login brute-force lock state WITHOUT incrementing when simply inspecting,
 * or records a failed login attempt for account + IP isolation.
 */
export function isLoginLocked(request: Request, username: string): RateLimitDecision {
  const now = Date.now();
  const ipHash = hashClientIp(getClientIp(request));
  const key = `auth-fail:${ipHash}:${username.trim().toLowerCase().slice(0, 64)}`;

  try {
    const row = getDb()
      .prepare("SELECT count, reset_at, blocked_until FROM rate_limits WHERE bucket_key = ?")
      .get(key) as { count: number; reset_at: number; blocked_until: number } | undefined;

    if (row && Number(row.blocked_until) > now) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.max(1, Math.ceil((Number(row.blocked_until) - now) / 1000)),
      };
    }
    const remaining = row && Number(row.reset_at) > now ? Math.max(0, 5 - Number(row.count)) : 5;
    return { allowed: true, remaining, retryAfterSec: 0 };
  } catch {
    return { allowed: true, remaining: 5, retryAfterSec: 0 };
  }
}

export function recordFailedLoginAttempt(request: Request, username: string): RateLimitDecision {
  // Trigger the 15-minute lockout on the 5th failed attempt (maxAttempts: 4 before lock).
  return consumeRateLimit(
    request,
    {
      name: "auth-fail",
      maxAttempts: 4,
      windowMs: 15 * 60 * 1000,
      blockDurationMs: 15 * 60 * 1000,
    },
    username,
  );
}

export function clearFailedLoginAttempts(request: Request, username: string): void {
  const ipHash = hashClientIp(getClientIp(request));
  const key = `auth-fail:${ipHash}:${username.trim().toLowerCase().slice(0, 64)}`;
  try {
    getDb().prepare("DELETE FROM rate_limits WHERE bucket_key = ?").run(key);
  } catch {
    // ignore
  }
}
