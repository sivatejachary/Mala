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
 * Checks and consumes a rate-limit token using both in-memory tracking and PostgreSQL
 * storage so temporary abusive traffic cools down without permanently banning IPs.
 */
export async function consumeRateLimit(
  request: Request,
  policy: RateLimitPolicy,
  subjectKey = "",
): Promise<RateLimitDecision> {
  const now = Date.now();
  const ipHash = hashClientIp(getClientIp(request));
  const compositeKey = subjectKey
    ? `${policy.name}:${ipHash}:${subjectKey.toLowerCase().slice(0, 64)}`
    : `${policy.name}:${ipHash}`;

  pruneMemoryBuckets(now);

  try {
    const db = await getDb();
    const res = await db.query<{
      count: number;
      reset_at: string;
      blocked_until: string;
    }>(
      "SELECT count, reset_at::text, blocked_until::text FROM rate_limits WHERE bucket_key = $1",
      [compositeKey],
    );
    const row = res.rows[0];

    if (row && Number(row.blocked_until) > now) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((Number(row.blocked_until) - now) / 1000),
      );
      return { allowed: false, remaining: 0, retryAfterSec };
    }

    const expired = !row || Number(row.reset_at) <= now;
    const nextCount = expired ? 1 : Number(row.count) + 1;
    const resetAt = expired ? now + policy.windowMs : Number(row.reset_at);

    if (nextCount > policy.maxAttempts) {
      const blockedUntil = now + policy.blockDurationMs;
      await db.query(
        `INSERT INTO rate_limits (bucket_key, count, reset_at, blocked_until)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (bucket_key) DO UPDATE SET
           count = EXCLUDED.count,
           reset_at = EXCLUDED.reset_at,
           blocked_until = EXCLUDED.blocked_until`,
        [compositeKey, nextCount, resetAt, blockedUntil],
      );

      const route = new URL(request.url).pathname;
      await logSecurityEvent({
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

    await db.query(
      `INSERT INTO rate_limits (bucket_key, count, reset_at, blocked_until)
       VALUES ($1, $2, $3, 0)
       ON CONFLICT (bucket_key) DO UPDATE SET
         count = EXCLUDED.count,
         reset_at = EXCLUDED.reset_at,
         blocked_until = 0`,
      [compositeKey, nextCount, resetAt],
    );

    return {
      allowed: true,
      remaining: Math.max(0, policy.maxAttempts - nextCount),
      retryAfterSec: 0,
    };
  } catch {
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
 * Checks login brute-force lock state without incrementing counters on inspection.
 */
export async function isLoginLocked(
  request: Request,
  username: string,
): Promise<RateLimitDecision> {
  const now = Date.now();
  const ipHash = hashClientIp(getClientIp(request));
  const key = `auth-fail:${ipHash}:${username.trim().toLowerCase().slice(0, 64)}`;

  try {
    const db = await getDb();
    const res = await db.query<{
      count: number;
      reset_at: string;
      blocked_until: string;
    }>(
      "SELECT count, reset_at::text, blocked_until::text FROM rate_limits WHERE bucket_key = $1",
      [key],
    );
    const row = res.rows[0];

    if (row && Number(row.blocked_until) > now) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.max(1, Math.ceil((Number(row.blocked_until) - now) / 1000)),
      };
    }
    const remaining =
      row && Number(row.reset_at) > now ? Math.max(0, 5 - Number(row.count)) : 5;
    return { allowed: true, remaining, retryAfterSec: 0 };
  } catch {
    return { allowed: true, remaining: 5, retryAfterSec: 0 };
  }
}

export async function recordFailedLoginAttempt(
  request: Request,
  username: string,
): Promise<RateLimitDecision> {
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

export async function clearFailedLoginAttempts(
  request: Request,
  username: string,
): Promise<void> {
  const ipHash = hashClientIp(getClientIp(request));
  const key = `auth-fail:${ipHash}:${username.trim().toLowerCase().slice(0, 64)}`;
  try {
    const db = await getDb();
    await db.query("DELETE FROM rate_limits WHERE bucket_key = $1", [key]);
  } catch {
    // ignore transient cleanup failure
  }
}
