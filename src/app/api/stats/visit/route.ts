import { jsonError, jsonOk, requireSameOrigin } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { incrementVisitorCount } from "@/lib/server/repositories";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const limit = await consumeRateLimit(request, {
    name: "stats-visit",
    maxAttempts: 20,
    windowMs: 60 * 1000,
    blockDurationMs: 2 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError("Too many requests.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const visitors = await incrementVisitorCount();
  return jsonOk({ visitors });
}
