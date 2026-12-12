import { jsonError, jsonOk, parseJsonBody } from "@/lib/server/http";
import { trackComplaintStatus } from "@/lib/server/repositories";
import { normalizePhoneDigits } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Privacy-safe public application/grievance tracker.
 * Requires matching Reference ID + 10-digit Phone Number and strips all PII/medical text.
 */
export async function POST(request: Request) {
  const body = await parseJsonBody<{ referenceId?: string; phoneNumber?: string }>(
    request,
  );
  const referenceId =
    typeof body?.referenceId === "string" ? body.referenceId.trim() : "";
  const phoneNumber =
    typeof body?.phoneNumber === "string"
      ? normalizePhoneDigits(body.phoneNumber)
      : "";

  if (!referenceId || !/^\d{10}$/.test(phoneNumber)) {
    return jsonError(
      "Both Reference ID and registered 10-digit mobile number are required.",
      400,
    );
  }

  const result = trackComplaintStatus(referenceId, phoneNumber);
  if (!result) {
    return jsonError(
      "No matching record found for the entered Reference ID and mobile number.",
      404,
    );
  }

  return jsonOk({ tracking: result });
}
