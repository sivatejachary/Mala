import { getSessionFromRequest } from "@/lib/server/auth";
import { jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = getSessionFromRequest(request);
  if (!session) {
    return jsonOk({ authenticated: false });
  }
  return jsonOk({
    authenticated: true,
    username: session.sub,
  });
}
