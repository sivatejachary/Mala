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
import { logSecurityEvent } from "@/lib/server/security-log";
import {
  isValidRecordId,
  validateGalleryPayload,
} from "@/lib/server/validators";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid gallery item ID.", 400);
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 128 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const check = validateGalleryPayload(parsed.data);
  if (!check.ok) return jsonError(check.error, 400);

  const updated = await updateGalleryItem(id, check.data);
  if (!updated) return jsonError("Gallery item not found.", 404);

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/gallery/[id]",
    request,
    detail: `Updated gallery item ${id} by ${auth.username}`,
  });
  return jsonOk({ item: updated }, 200, { privateNoStore: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  if (!isValidRecordId(id)) {
    return jsonError("Invalid gallery item ID.", 400);
  }

  const deletion = await removeGalleryItem(id);
  if (!deletion.deleted) return jsonError("Gallery item not found.", 404);

  if (deletion.removedSrc && !deletion.srcStillReferenced) {
    try {
      const {
        destroyCloudinaryAsset,
        extractManagedCloudinaryAsset,
        isCloudinaryConfigured,
      } = await import("@/lib/server/cloudinary");
      const asset = extractManagedCloudinaryAsset(deletion.removedSrc);
      if (asset && isCloudinaryConfigured()) {
        await destroyCloudinaryAsset(asset.publicId, asset.resourceType);
      }
    } catch {
      // Ignore upstream CDN cleanup errors after primary record deletion
    }
  }

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/gallery/[id]",
    request,
    detail: `Deleted gallery item ${id} by ${auth.username}`,
  });
  return jsonOk({ deleted: true, id }, 200, { privateNoStore: true });
}
