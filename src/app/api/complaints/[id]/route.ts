import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeComplaint, setComplaintStatus } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import { isValidComplaintStatus, isValidRecordId } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid complaint record ID.", 400);
  }

  const parsed = await parseJsonBody<{
    status?: string;
    assignedUnit?: string;
    actionNote?: string;
  }>(request, 32 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;
  if (!body?.status || !isValidComplaintStatus(body.status)) {
    return jsonError("Valid complaint status is required.", 400);
  }

  const updated = await setComplaintStatus(
    id,
    body.status,
    typeof body.assignedUnit === "string" ? body.assignedUnit.slice(0, 140) : undefined,
    typeof body.actionNote === "string" ? body.actionNote.slice(0, 1000) : undefined,
  );
  if (!updated) return jsonError("Complaint record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/complaints/[id]",
    request,
    detail: `Admin '${auth.username}' updated complaint '${id}' status to '${body.status}'`,
  });

  return jsonOk({ complaint: updated }, 200, { privateNoStore: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid complaint record ID.", 400);
  }

  const deleted = await removeComplaint(id);
  if (!deleted) return jsonError("Complaint record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "warn",
    route: "/api/complaints/[id]",
    request,
    detail: `Admin '${auth.username}' deleted complaint '${id}'`,
  });

  return jsonOk({ deleted: true, id }, 200, { privateNoStore: true });
}
