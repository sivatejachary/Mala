import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getSessionMaxAgeSeconds,
  recordAdminLastLogin,
  verifyAdminCredentialsWithRecovery,
} from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonError,
  jsonOk,
  parseJsonBody,
  requireSameOrigin,
} from "@/lib/server/http";
import {
  clearFailedLoginAttempts,
  isLoginLocked,
  recordFailedLoginAttempt,
} from "@/lib/server/rate-limit";
import { logSecurityEvent } from "@/lib/server/security-log";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const parsed = await parseJsonBody<{
    username?: string;
    password?: string;
    otp?: string;
  }>(request, 8 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const body = parsed.data;
  if (
    typeof body.username !== "string" ||
    typeof body.password !== "string" ||
    !body.username.trim() ||
    !body.password.trim()
  ) {
    return jsonError("Username and password are required.", 400);
  }

  const normalizedUser = body.username.trim().toLowerCase().slice(0, 80);
  const lock = await isLoginLocked(request, normalizedUser);
  if (!lock.allowed) {
    await logSecurityEvent({
      eventType: "AUTH_LOCKOUT",
      severity: "high",
      route: "/api/auth/login",
      request,
      detail: `Blocked login during brute-force cooldown for user '${normalizedUser}'`,
    });
    return jsonError(
      `Too many failed attempts. Try again in ${Math.ceil(lock.retryAfterSec / 60)} minutes.`,
      429,
      { "Retry-After": String(lock.retryAfterSec) },
    );
  }

  const otpCode = typeof body.otp === "string" ? body.otp : "";
  const result = await verifyAdminCredentialsWithRecovery(
    body.username,
    body.password,
    otpCode,
  );

  if (!result.configured) {
    await logSecurityEvent({
      eventType: "AUTH_UNCONFIGURED",
      severity: "critical",
      route: "/api/auth/login",
      request,
      detail: "Admin login blocked: mandatory production auth/TOTP/session secret config incomplete",
    });
    return jsonError(
      "Admin security / MFA configuration is incomplete on the server.",
      503,
    );
  }

  if (result.mfaRequired) {
    const submittedOtp = otpCode.trim().length > 0;
    if (submittedOtp) {
      const attemptState = await recordFailedLoginAttempt(request, normalizedUser);
      await logSecurityEvent({
        eventType: "AUTH_FAILURE",
        severity: attemptState.allowed ? "high" : "critical",
        route: "/api/auth/login",
        request,
        detail: `Failed MFA/TOTP verification attempt for '${normalizedUser}'`,
      });
      return NextResponseMfaPrompt(
        "Invalid, expired, or previously used authenticator / recovery code.",
      );
    }

    await logSecurityEvent({
      eventType: "AUTH_MFA_REQUIRED",
      severity: "warn",
      route: "/api/auth/login",
      request,
      detail: `MFA challenge triggered for admin '${normalizedUser}'`,
    });
    return NextResponseMfaPrompt("Authenticator 6-digit verification code is required.");
  }

  if (!result.valid) {
    const attemptState = await recordFailedLoginAttempt(request, normalizedUser);
    await logSecurityEvent({
      eventType: "AUTH_FAILURE",
      severity: attemptState.allowed ? "warn" : "high",
      route: "/api/auth/login",
      request,
      detail: `Failed admin sign-in attempt for '${normalizedUser}'`,
    });
    return jsonError("Invalid credentials.", 401);
  }

  await clearFailedLoginAttempts(request, normalizedUser);
  await recordAdminLastLogin(normalizedUser);
  const token = await createSessionToken(normalizedUser);

  if (result.usedRecoveryCode) {
    await logSecurityEvent({
      eventType: "AUTH_MFA_RECOVERY_USED",
      severity: "high",
      route: "/api/auth/login",
      request,
      detail: `Single-use MFA recovery code consumed for admin '${normalizedUser}'`,
    });
  } else {
    await logSecurityEvent({
      eventType: "AUTH_SUCCESS",
      severity: "info",
      route: "/api/auth/login",
      request,
      detail: `Admin '${normalizedUser}' signed in`,
    });
  }

  const response = jsonOk(
    {
      authenticated: true,
      username: normalizedUser,
    },
    200,
    { privateNoStore: true },
  );

  response.cookies.set(
    ADMIN_COOKIE_NAME,
    token,
    buildCookieOptions(request, getSessionMaxAgeSeconds(), true, "strict"),
  );

  return response;
}

function NextResponseMfaPrompt(message: string) {
  return NextResponse.json(
    {
      error: message,
      mfaRequired: true,
    },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
}
