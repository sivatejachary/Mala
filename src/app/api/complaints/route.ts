import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
  requireSameOrigin,
} from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { createComplaint, listComplaints } from "@/lib/server/repositories";
import { validateComplaintPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const type = searchParams.get("type");

  const allComplaints = await listComplaints();
  const complaints = allComplaints.filter((c) => {
    if (status && c.status !== status) return false;
    if (type && c.complaintType !== type) return false;
    return true;
  });

  return jsonOk({ complaints }, 200, { privateNoStore: true });
}

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const limit = await consumeRateLimit(request, {
    name: "complaints-create",
    maxAttempts: 10,
    windowMs: 10 * 60 * 1000,
    blockDurationMs: 15 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError(
      "Too many complaint submissions. Please wait before submitting another.",
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 3_500_000);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const check = validateComplaintPayload(parsed.data);
  if (!check.ok) return jsonError(check.error, 400);

  const complaint = await createComplaint(check.data);
  return jsonOk({ complaint }, 201, { privateNoStore: true });
}
