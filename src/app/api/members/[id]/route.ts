import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeMember, setMemberStatus } from "@/lib/server/repositories";
import { isValidMemberStatus } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const body = await parseJsonBody<{ status?: string }>(request);
  if (!body?.status || !isValidMemberStatus(body.status)) {
    return jsonError("Valid member status is required.", 400);
  }

  const updated = setMemberStatus(id, body.status);
  if (!updated) return jsonError("Member record not found.", 404);

  return jsonOk({ member: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const deleted = removeMember(id);
  if (!deleted) return jsonError("Member record not found.", 404);

  return jsonOk({ deleted: true, id });
}
