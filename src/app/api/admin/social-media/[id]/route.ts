import { jsonError, jsonOk, parseJsonBody, requireAdmin } from "@/lib/server/http";
import { logSecurityEvent } from "@/lib/server/security-log";
import {
  deleteSocialPostById,
  updateSocialPostById,
} from "@/lib/server/social-repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;

  const { id } = await params;
  const cleanId = decodeURIComponent(id || "").trim();
  if (!cleanId || cleanId.length > 200) {
    return jsonError("Invalid social post ID.", 400);
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 32 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const patch: {
    isVisible?: boolean;
    isFeatured?: boolean;
    isPinned?: boolean;
    caption?: string;
  } = {};

  if (typeof parsed.data.isVisible === "boolean") patch.isVisible = parsed.data.isVisible;
  if (typeof parsed.data.isFeatured === "boolean") patch.isFeatured = parsed.data.isFeatured;
  if (typeof parsed.data.isPinned === "boolean") patch.isPinned = parsed.data.isPinned;
  if (typeof parsed.data.caption === "string") patch.caption = parsed.data.caption;

  if (Object.keys(patch).length === 0) {
    return jsonError("No valid update fields supplied.", 400);
  }

  const updated = await updateSocialPostById(cleanId, patch);
  if (!updated) {
    return jsonError("Social media post not found.", 404);
  }

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/admin/social-media/[id]",
    request,
    detail: `Admin ${auth.username} updated social post ${cleanId}`,
  });

  return jsonOk({ ok: true, post: updated }, 200, { privateNoStore: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;

  const { id } = await params;
  const cleanId = decodeURIComponent(id || "").trim();
  if (!cleanId || cleanId.length > 200) {
    return jsonError("Invalid social post ID.", 400);
  }

  const deleted = await deleteSocialPostById(cleanId);
  if (!deleted) {
    return jsonError("Social media post not found.", 404);
  }

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/admin/social-media/[id]",
    request,
    detail: `Admin ${auth.username} deleted social post ${cleanId}`,
  });

  return jsonOk({ ok: true, deletedId: cleanId }, 200, { privateNoStore: true });
}
