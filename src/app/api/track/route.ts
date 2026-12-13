import { jsonError, jsonOk, parseJsonBody, requireSameOrigin } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { trackComplaintStatus } from "@/lib/server/repositories";
import { normalizePhoneDigits } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Privacy-safe public application/grievance tracker.
 * Requires matching Reference ID + 10-digit Phone Number and strips all PII/medical text.
 */
export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const limit = await consumeRateLimit(request, {
    name: "track-lookup",
    maxAttempts: 15,
    windowMs: 60 * 1000,
    blockDurationMs: 5 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError("Too many status lookups. Please wait a few minutes.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const parsed = await parseJsonBody<{ referenceId?: string; phoneNumber?: string }>(
    request,
    16 * 1024,
  );
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;

  const referenceId =
    typeof body?.referenceId === "string" ? body.referenceId.trim() : "";
  const phoneNumber =
    typeof body?.phoneNumber === "string"
      ? normalizePhoneDigits(body.phoneNumber)
      : "";

  if (!referenceId || referenceId.length > 48 || !/^\d{10}$/.test(phoneNumber)) {
    return jsonError(
      "Both Reference ID and registered 10-digit mobile number are required.",
      400,
    );
  }

  const result = await trackComplaintStatus(referenceId, phoneNumber);
  if (!result) {
    return jsonError(
      "No matching record found for the entered Reference ID and mobile number.",
      404,
    );
  }

  return jsonOk({ tracking: result }, 200, { privateNoStore: true });
}
