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
} from "@/lib/server/http";
import {
  createMember,
  findActiveMemberByAadhaar,
  listMembers,
} from "@/lib/server/repositories";
import { validateMemberPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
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

  const members = listMembers().filter((m) => {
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

  return jsonOk({ members });
}

export async function POST(request: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

  const check = validateMemberPayload(body);
  if (!check.ok) return jsonError(check.error, 400);

  const existing = findActiveMemberByAadhaar(check.data.aadhaarNumber);
  if (existing) {
    return jsonError(
      `An application with this Aadhaar already exists (Member ID: ${existing.memberId}).`,
      409,
    );
  }

  const member = createMember(check.data);
  return jsonOk({ member }, 201);
}
