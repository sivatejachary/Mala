import { NextResponse } from "next/server";
import {
  isAdminAuthConfigured,
  isAdminMfaConfigured,
} from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { jsonOk, requireAdmin } from "@/lib/server/http";
import { listRecentSecurityEvents } from "@/lib/server/security-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const integrityRow = getDb()
    .prepare("PRAGMA quick_check(1)")
    .get() as Record<string, unknown> | undefined;
  const integrityOk = Object.values(integrityRow || {})[0] === "ok";

  return jsonOk(
    {
      securityPosture: {
        adminCredentialsConfigured: isAdminAuthConfigured(),
        passwordHashConfigured: Boolean(process.env.ADMIN_PASSWORD_HASH?.trim()),
        sessionSecretConfigured: Boolean(
          process.env.SESSION_SECRET?.trim() && process.env.SESSION_SECRET.trim().length >= 32,
        ),
        mfaConfigured: isAdminMfaConfigured(),
        sqliteIntegrityOk: integrityOk,
      },
      events: listRecentSecurityEvents(60),
    },
    200,
    { privateNoStore: true },
  );
}
