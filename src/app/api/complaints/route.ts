import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import { createComplaint, listComplaints } from "@/lib/server/repositories";
import { validateComplaintPayload } from "@/lib/server/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const type = searchParams.get("type");

  const complaints = listComplaints().filter((c) => {
    if (status && c.status !== status) return false;
    if (type && c.complaintType !== type) return false;
    return true;
  });

  return jsonOk({ complaints });
}

export async function POST(request: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

  const check = validateComplaintPayload(body);
  if (!check.ok) return jsonError(check.error, 400);

  const complaint = createComplaint(check.data);
  return jsonOk({ complaint }, 201);
}
