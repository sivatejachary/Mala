import { NextResponse } from "next/server";
import { localizeGalleryItem } from "@/lib/malamahanadu-i18n";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { createGalleryItem, listGalleryItems } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import { validateGalleryPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const category = searchParams.get("category");
  const region = searchParams.get("region");

  const allItems = await listGalleryItems();
  const items = allItems.filter((item) => {
    if (type && item.type !== type) return false;
    if (category) {
      const catEn = localizeGalleryItem(item, "en").category;
      const catTe = localizeGalleryItem(item, "te").category;
      if (item.category !== category && catEn !== category && catTe !== category) {
        return false;
      }
    }
    if (region && item.region !== region && item.region !== "central") return false;
    return true;
  });

  return jsonOk({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 128 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const check = validateGalleryPayload(parsed.data);
  if (!check.ok) return jsonError(check.error, 400);

  const item = await createGalleryItem(check.data);
  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/gallery",
    request,
    detail: `Added gallery item ${item.id} by ${auth.username}`,
  });
  return jsonOk({ item }, 201, { privateNoStore: true });
}
