import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getSessionMaxAgeSeconds,
  verifyAdminCredentials,
} from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonError,
  jsonOk,
  parseJsonBody,
} from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await parseJsonBody<{ username?: string; password?: string }>(
    request,
  );
  if (
    !body ||
    typeof body.username !== "string" ||
    typeof body.password !== "string" ||
    !body.username.trim() ||
    !body.password.trim()
  ) {
    return jsonError("Username and password are required.", 400);
  }

  if (!verifyAdminCredentials(body.username, body.password)) {
    return jsonError("Invalid credentials.", 401);
  }

  const normalizedUser = body.username.trim().toLowerCase();
  const token = createSessionToken(normalizedUser);
  const response = jsonOk({
    authenticated: true,
    username: normalizedUser,
  });

  response.cookies.set(
    ADMIN_COOKIE_NAME,
    token,
    buildCookieOptions(request, getSessionMaxAgeSeconds(), true),
  );

  return response;
}
