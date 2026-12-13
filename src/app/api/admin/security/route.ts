import { NextResponse } from "next/server";
import {
  hasAdminRecoveryCodesConfigured,
  isAdminAuthConfigured,
  isAdminMfaConfigured,
} from "@/lib/server/auth";
import { checkDatabaseHealth } from "@/lib/server/db";
import { jsonOk, requireAdmin } from "@/lib/server/http";
import { listRecentSecurityEvents } from "@/lib/server/security-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const [databaseConnected, events] = await Promise.all([
    checkDatabaseHealth(),
    listRecentSecurityEvents(60),
  ]);

  const { isCloudinaryConfigured } = await import("@/lib/server/cloudinary");

  return jsonOk(
    {
      securityPosture: {
        adminCredentialsConfigured: isAdminAuthConfigured(),
        passwordHashConfigured: Boolean(process.env.ADMIN_PASSWORD_HASH?.trim()),
        sessionSecretConfigured: Boolean(
          process.env.SESSION_SECRET?.trim() &&
            process.env.SESSION_SECRET.trim().length >= 32,
        ),
        mfaConfigured: isAdminMfaConfigured(),
        recoveryCodesConfigured: hasAdminRecoveryCodesConfigured(),
        databaseConnected,
        databaseEngine: "PostgreSQL",
        cloudinaryConfigured: isCloudinaryConfigured(),
      },
      events,
    },
    200,
    { privateNoStore: true },
  );
}
