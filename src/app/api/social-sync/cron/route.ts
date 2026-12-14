import crypto from "node:crypto";
import { jsonError, jsonOk } from "@/lib/server/http";
import { getSessionFromRequest } from "@/lib/server/auth";
import { syncSocialMediaPlatforms } from "@/lib/server/social-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAuthorizedCronSecret(request: Request): boolean {
  const configured = process.env.CRON_SECRET?.trim();
  if (!configured || configured.length < 16) return false;
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const token = auth.slice(7).trim();
  const a = crypto.createHash("sha256").update(token, "utf8").digest();
  const b = crypto.createHash("sha256").update(configured, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}

async function handleScheduledSync(request: Request) {
  const cronOk = isAuthorizedCronSecret(request);
  const adminSession = cronOk ? null : await getSessionFromRequest(request);
  if (!cronOk && !adminSession) {
    return jsonError("Unauthorized scheduled sync request.", 401);
  }

  const result = await syncSocialMediaPlatforms({
    trigger: "cron",
    force: true,
  });

  return jsonOk(
    {
      syncedAt: new Date().toISOString(),
      ran: result.ran,
      outcomes: result.outcomes,
    },
    200,
    { privateNoStore: true },
  );
}

export async function GET(request: Request) {
  return handleScheduledSync(request);
}

export async function POST(request: Request) {
  return handleScheduledSync(request);
}
