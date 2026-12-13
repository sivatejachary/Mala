import { NextResponse } from "next/server";
import { jsonOk, requireAdmin } from "@/lib/server/http";
import { getDatabaseHealthStats } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;
  return jsonOk(await getDatabaseHealthStats(), 200, { privateNoStore: true });
}
