import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeComplaint, setComplaintStatus } from "@/lib/server/repositories";
import { isValidComplaintStatus } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const body = await parseJsonBody<{
    status?: string;
    assignedUnit?: string;
    actionNote?: string;
  }>(request);
  if (!body?.status || !isValidComplaintStatus(body.status)) {
    return jsonError("Valid complaint status is required.", 400);
  }

  const updated = setComplaintStatus(
    id,
    body.status,
    typeof body.assignedUnit === "string" ? body.assignedUnit : undefined,
    typeof body.actionNote === "string" ? body.actionNote : undefined,
  );
  if (!updated) return jsonError("Complaint record not found.", 404);

  return jsonOk({ complaint: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const deleted = removeComplaint(id);
  if (!deleted) return jsonError("Complaint record not found.", 404);

  return jsonOk({ deleted: true, id });
}
