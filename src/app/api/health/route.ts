import { jsonError, jsonOk } from "@/lib/server/http";
import { getDatabaseHealthStats } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const counts = getDatabaseHealthStats();
    return jsonOk({
      status: "ok",
      runtime: "nodejs",
      nodeVersion: process.version,
      database: "sqlite",
      timestamp: new Date().toISOString(),
      counts,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database unavailable";
    return jsonError(message, 500);
  }
}
