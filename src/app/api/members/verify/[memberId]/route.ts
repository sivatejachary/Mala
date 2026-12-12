import { jsonError, jsonOk } from "@/lib/server/http";
import { findMemberByVerifyId, toPublicVerifiedMember } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ memberId: string }> },
) {
  const { memberId } = await params;
  let decodedId = "";
  try {
    decodedId = decodeURIComponent(memberId || "");
  } catch {
    return jsonError("Invalid Member ID format.", 400);
  }
  if (!decodedId.trim()) {
    return jsonError("Member ID is required.", 400);
  }

  const member = findMemberByVerifyId(decodedId);
  if (!member) {
    return jsonOk({ verified: false, member: null }, 404);
  }

  return jsonOk({
    verified: member.status === "approved",
    member: toPublicVerifiedMember(member),
  });
}
