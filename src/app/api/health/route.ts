import { getSessionFromRequest } from "@/lib/server/auth";
import { jsonError, jsonOk } from "@/lib/server/http";
import { checkDatabaseHealth } from "@/lib/server/db";
import { getDatabaseHealthStats } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session) {
      const dbOk = await checkDatabaseHealth();
      if (!dbOk) {
        return jsonError("Service health check unavailable.", 503);
      }
      return jsonOk(
        {
          status: "ok",
          timestamp: new Date().toISOString(),
        },
        200,
        { privateNoStore: true },
      );
    }

    const counts = await getDatabaseHealthStats();
    return jsonOk(
      {
        status: "ok",
        timestamp: new Date().toISOString(),
        counts,
      },
      200,
      { privateNoStore: true },
    );
  } catch {
    return jsonError("Service health check unavailable.", 500);
  }
}
