import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import {
  removeGalleryItem,
  updateGalleryItem,
} from "@/lib/server/repositories";
import { validateGalleryPayload } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

  const check = validateGalleryPayload(body);
  if (!check.ok) return jsonError(check.error, 400);

  const updated = updateGalleryItem(id, check.data);
  if (!updated) return jsonError("Gallery item not found.", 404);

  return jsonOk({ item: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  const deleted = removeGalleryItem(id);
  if (!deleted) return jsonError("Gallery item not found.", 404);

  return jsonOk({ deleted: true, id });
}
