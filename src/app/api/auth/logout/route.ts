import { ADMIN_COOKIE_NAME } from "@/lib/server/auth";
import { buildCookieOptions, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const response = jsonOk({ authenticated: false });
  response.cookies.set(
    ADMIN_COOKIE_NAME,
    "",
    buildCookieOptions(request, 0, true),
  );
  return response;
}
