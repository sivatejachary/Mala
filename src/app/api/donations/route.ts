import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { createDonation, listDonations } from "@/lib/server/repositories";
import { validateDonationPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const donations = listDonations().filter((d) =>
    status ? d.status === status : true,
  );
  return jsonOk({ donations });
}

export async function POST(request: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

  const check = validateDonationPayload(body);
  if (!check.ok) return jsonError(check.error, 400);

  const donation = createDonation(check.data);
  return jsonOk({ donation }, 201);
}
