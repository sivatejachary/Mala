import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeMember, setMemberStatus } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import { isValidMemberStatus, isValidRecordId } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid member record ID.", 400);
  }

  const parsed = await parseJsonBody<{ status?: string }>(request, 16 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  if (!parsed.data?.status || !isValidMemberStatus(parsed.data.status)) {
    return jsonError("Valid member status is required.", 400);
  }

  const updated = await setMemberStatus(id, parsed.data.status);
  if (!updated) return jsonError("Member record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/members/[id]",
    request,
    detail: `Admin '${auth.username}' updated member '${id}' status to '${parsed.data.status}'`,
  });

  return jsonOk({ member: updated }, 200, { privateNoStore: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid member record ID.", 400);
  }

  const deleted = await removeMember(id);
  if (!deleted) return jsonError("Member record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "warn",
    route: "/api/members/[id]",
    request,
    detail: `Admin '${auth.username}' deleted member record '${id}'`,
  });

  return jsonOk({ deleted: true, id }, 200, { privateNoStore: true });
}
