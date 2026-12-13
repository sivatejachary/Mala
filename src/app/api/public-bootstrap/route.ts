import { NextResponse } from "next/server";
import { getPublicBootstrapSnapshot } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Pure public portal snapshot endpoint containing zero cookies, zero user/admin state,
 * and zero database writes, enabling safe CDN Edge caching (`s-maxage=30`).
 */
export async function GET() {
  const snapshot = await getPublicBootstrapSnapshot(false);
  return NextResponse.json(
    {
      items: snapshot.items,
      poll: snapshot.poll,
      overrides: snapshot.overrides,
      visitors: snapshot.visitors,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
      },
    },
  );
}
