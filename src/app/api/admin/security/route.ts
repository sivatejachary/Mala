import { NextResponse } from "next/server";
import {
  countActiveDatabaseAdmins,
  getProductionSecurityPostureFlags,
  isAdminAuthConfigured,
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
  const flags = getProductionSecurityPostureFlags();

  return jsonOk(
    {
      securityPosture: {
        adminCredentialsConfigured: isAdminAuthConfigured() || dbAdminCount > 0,
        databaseAdminUsersCount: dbAdminCount,
        passwordHashConfigured: flags.passwordHashConfigured || dbAdminCount > 0,
        sessionSecretConfigured: flags.sessionSecretConfigured,
        mfaConfigured: flags.mfaConfigured,
        recoveryCodesConfigured: flags.recoveryCodesConfigured,
        mandatoryProductionConfigReady: flags.mandatoryProductionConfigReady,
        paymentWebhookSecretConfigured: Boolean(process.env.PAYMENT_WEBHOOK_SECRET?.trim()),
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
