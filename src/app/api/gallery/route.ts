import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { createGalleryItem, listGalleryItems } from "@/lib/server/repositories";
import { validateGalleryPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const category = searchParams.get("category");

  const items = listGalleryItems().filter((item) => {
    if (type && item.type !== type) return false;
    if (category && item.category !== category) return false;
    return true;
  });

  return jsonOk({ items });
}

export async function POST(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

  const check = validateGalleryPayload(body);
  if (!check.ok) return jsonError(check.error, 400);

  const item = createGalleryItem(check.data);
  return jsonOk({ item }, 201);
}
