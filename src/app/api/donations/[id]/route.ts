import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeDonation, setDonationStatus } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import { isValidDonationStatus, isValidRecordId } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid donation record ID.", 400);
  }

  const parsed = await parseJsonBody<{ status?: string }>(request, 16 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  if (!parsed.data?.status || !isValidDonationStatus(parsed.data.status)) {
    return jsonError("Valid donation status is required.", 400);
  }

  const updated = await setDonationStatus(id, parsed.data.status);
  if (!updated) return jsonError("Donation record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/donations/[id]",
    request,
    detail: `Admin '${auth.username}' updated donation '${id}' status to '${parsed.data.status}'`,
  });

  return jsonOk({ donation: updated }, 200, { privateNoStore: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid donation record ID.", 400);
  }

  const deleted = await removeDonation(id);
  if (!deleted) return jsonError("Donation record not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "warn",
    route: "/api/donations/[id]",
    request,
    detail: `Admin '${auth.username}' deleted donation '${id}'`,
  });

  return jsonOk({ deleted: true, id }, 200, { privateNoStore: true });
}
