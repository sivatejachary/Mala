import {
  getSessionFromRequest,
  isAdminMfaConfigured,
} from "@/lib/server/auth";
import { jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return jsonOk(
      {
        authenticated: false,
        mfaEnabled: isAdminMfaConfigured(),
      },
      200,
      { privateNoStore: true },
    );
  }
  return jsonOk(
    {
      authenticated: true,
      username: session.sub,
      mfaEnabled: isAdminMfaConfigured(),
    },
    200,
    { privateNoStore: true },
  );
}
