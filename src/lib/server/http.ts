import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/server/auth";

export function jsonOk<T>(data: T, status = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function jsonError(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

export function requireAdmin(
  request: Request,
): { username: string } | NextResponse {
  const session = getSessionFromRequest(request);
  if (!session) {
    return jsonError("Unauthorized: admin sign-in required.", 401);
  }
  return { username: session.sub };
}

export async function parseJsonBody<T>(request: Request): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return request.url.startsWith("https://");
}

export function buildCookieOptions(
  request: Request,
  maxAgeSeconds: number,
  httpOnly = true,
) {
  return {
    httpOnly,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
    secure: isHttpsRequest(request),
  };
}
