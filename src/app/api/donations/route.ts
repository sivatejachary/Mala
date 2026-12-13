import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
  requireSameOrigin,
} from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import {
  createDonation,
  DuplicateDonationError,
  listDonations,
} from "@/lib/server/repositories";
import { validateDonationPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const allDonations = await listDonations();
  const donations = allDonations.filter((d) =>
    status ? d.status === status : true,
  );
  return jsonOk({ donations }, 200, { privateNoStore: true });
}

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const limit = await consumeRateLimit(request, {
    name: "donations-create",
    maxAttempts: 10,
    windowMs: 10 * 60 * 1000,
    blockDurationMs: 15 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError("Too many requests. Please wait before trying again.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 64 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const check = validateDonationPayload(parsed.data);
  if (!check.ok) return jsonError(check.error, 400);

  try {
    const donation = await createDonation(check.data);
    return jsonOk({ donation }, 201, { privateNoStore: true });
  } catch (err) {
    if (err instanceof DuplicateDonationError) {
      return jsonError(err.message, 409);
    }
    return jsonError("Failed to record donation.", 500);
  }
}
