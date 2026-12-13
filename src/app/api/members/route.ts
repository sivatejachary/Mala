import { NextResponse } from "next/server";
import {
  normalizeDistrictForLocale,
  normalizeMandalForLocale,
  normalizeStateForLocale,
} from "@/lib/malamahanadu-i18n";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
  requireSameOrigin,
} from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import {
  createMember,
  findActiveMemberByAadhaar,
  listMembers,
} from "@/lib/server/repositories";
import { validateMemberPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");
  const district = searchParams.get("district");
  const mandal = searchParams.get("mandal");
  const status = searchParams.get("status");

  const normState = state ? normalizeStateForLocale(state, "en") : "";
  const normDistrict = district ? normalizeDistrictForLocale(district, "en") : "";
  const normMandal =
    district && mandal ? normalizeMandalForLocale(district, mandal, "en") : mandal || "";

  const allMembers = await listMembers();
  const members = allMembers.filter((m) => {
    if (state && normalizeStateForLocale(m.state, "en") !== normState) return false;
    if (district && normalizeDistrictForLocale(m.district, "en") !== normDistrict) {
      return false;
    }
    if (
      mandal &&
      normalizeMandalForLocale(m.district, m.mandal, "en") !== normMandal &&
      m.mandal !== mandal
    ) {
      return false;
    }
    if (status && m.status !== status) return false;
    return true;
  });

  return jsonOk({ members }, 200, { privateNoStore: true });
}

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const limit = await consumeRateLimit(request, {
    name: "members-register",
    maxAttempts: 10,
    windowMs: 10 * 60 * 1000,
    blockDurationMs: 15 * 60 * 1000,
  });
  if (!limit.allowed) {
    return jsonError(
      "Too many registration submissions. Please wait before trying again.",
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 5 * 1024 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const check = validateMemberPayload(parsed.data);
  if (!check.ok) return jsonError(check.error, 400);

  const existing = await findActiveMemberByAadhaar(check.data.aadhaarNumber);
  if (existing) {
    // Non-enumerating message: never disclose an existing user's Member ID
    return jsonError(
      "An active membership application is already registered with these Aadhaar details.",
      409,
    );
  }

  const member = await createMember(check.data);
  return jsonOk({ member }, 201, { privateNoStore: true });
}
