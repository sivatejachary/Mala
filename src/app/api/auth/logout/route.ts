import {
  ADMIN_COOKIE_NAME,
  parseCookies,
  revokeSessionToken,
} from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonOk,
  requireSameOrigin,
} from "@/lib/server/http";
import { logSecurityEvent } from "@/lib/server/security-log";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const cookies = parseCookies(request);
  await revokeSessionToken(cookies[ADMIN_COOKIE_NAME]);

  await logSecurityEvent({
    eventType: "AUTH_LOGOUT",
    severity: "info",
    route: "/api/auth/logout",
    request,
    detail: "Admin session revoked and cleared",
  });

  const response = jsonOk({ authenticated: false }, 200, { privateNoStore: true });
  response.cookies.set(
    ADMIN_COOKIE_NAME,
    "",
    buildCookieOptions(request, 0, true, "strict"),
  );
  return response;
}
