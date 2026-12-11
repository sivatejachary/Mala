import { NextResponse } from "next/server";
import { jsonError, jsonOk, requireAdmin } from "@/lib/server/http";
import { removeGalleryItem } from "@/lib/server/repositories";

export const runtime = "nodejs";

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
