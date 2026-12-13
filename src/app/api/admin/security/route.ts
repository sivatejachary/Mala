import { NextResponse } from "next/server";
import {
  countActiveDatabaseAdmins,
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

  const [databaseConnected, events, dbAdminCount] = await Promise.all([
    checkDatabaseHealth(),
    listRecentSecurityEvents(60),
    countActiveDatabaseAdmins(),
  ]);

  const { isCloudinaryConfigured } = await import("@/lib/server/cloudinary");

  return jsonOk(
    {
      securityPosture: {
        adminCredentialsConfigured: isAdminAuthConfigured() || dbAdminCount > 0,
        databaseAdminUsersCount: dbAdminCount,
        passwordHashConfigured:
          Boolean(process.env.ADMIN_PASSWORD_HASH?.trim()) || dbAdminCount > 0,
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
