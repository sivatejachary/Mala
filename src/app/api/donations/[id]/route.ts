import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { removeDonation, setDonationStatus } from "@/lib/server/repositories";
import { isValidDonationStatus } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const body = await parseJsonBody<{ status?: string }>(request);
  if (!body?.status || !isValidDonationStatus(body.status)) {
    return jsonError("Valid donation status is required.", 400);
  }

  const updated = setDonationStatus(id, body.status);
  if (!updated) return jsonError("Donation record not found.", 404);

  return jsonOk({ donation: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const deleted = removeDonation(id);
  if (!deleted) return jsonError("Donation record not found.", 404);

  return jsonOk({ deleted: true, id });
}
