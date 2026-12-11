import { jsonOk } from "@/lib/server/http";
import { getDatabaseHealthStats } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return jsonOk(getDatabaseHealthStats());
}
