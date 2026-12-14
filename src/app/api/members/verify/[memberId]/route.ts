import { jsonError, jsonOk } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { findMemberByVerifyId, toPublicVerifiedMember } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ memberId: string }> },
) {
  const limit = await consumeRateLimit(request, {
    name: "member-verify",
    maxAttempts: 12,
    windowMs: 60 * 1000,
    blockDurationMs: 10 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError("Too many verification lookups. Please wait a moment.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const { memberId } = await params;
  let decodedId = "";
  try {
    decodedId = decodeURIComponent(memberId || "").trim();
  } catch {
    return jsonError("Invalid Member ID format.", 400);
  }
  if (!decodedId || decodedId.length > 48 || !/^[a-zA-Z0-9_-]+$/.test(decodedId)) {
    return jsonError("Invalid Member ID format.", 400);
  }

  const member = await findMemberByVerifyId(decodedId);
  if (!member) {
    return jsonOk(
      { verified: false, memberStatus: null, verifiedId: null, member: null },
      404,
      { privateNoStore: true },
    );
  }

  // Strictly suppress ALL personal data (name, father, photo, location, phone) for unapproved IDs.
  if (member.status !== "approved") {
    return jsonOk(
      {
        verified: false,
        memberStatus: member.status,
        verifiedId: member.memberId,
        member: null,
      },
      200,
      { privateNoStore: true },
    );
  }

  return jsonOk(
    {
      verified: true,
      memberStatus: member.status,
      verifiedId: member.memberId,
      member: toPublicVerifiedMember(member),
    },
    200,
    { privateNoStore: true },
  );
}
