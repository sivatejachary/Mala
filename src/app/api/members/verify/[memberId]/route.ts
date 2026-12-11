import { jsonError, jsonOk } from "@/lib/server/http";
import { findMemberByVerifyId, maskAadhaar } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ memberId: string }> },
) {
  const { memberId } = await params;
  const decodedId = decodeURIComponent(memberId || "");
  if (!decodedId.trim()) {
    return jsonError("Member ID is required.", 400);
  }

  const member = findMemberByVerifyId(decodedId);
  if (!member) {
    return jsonOk({ verified: false, member: null }, 404);
  }

  return jsonOk({
    verified: member.status === "approved",
    member: {
      ...member,
      aadhaarNumber: maskAadhaar(member.aadhaarNumber),
    },
  });
}
