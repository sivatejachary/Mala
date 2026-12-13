import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/server/auth";
import { logSecurityEvent } from "@/lib/server/security-log";

const DEFAULT_JSON_MAX_BYTES = 256 * 1024; // 256 KB

export function jsonOk<T>(
  data: T,
  status = 200,
  options: { privateNoStore?: boolean } = {},
): NextResponse {
  const headers: Record<string, string> = {};
  if (options.privateNoStore) {
    headers["Cache-Control"] = "private, no-store, max-age=0";
  }
  return NextResponse.json(data, { status, headers });
}

export function jsonError(
  message: string,
  status = 400,
  extraHeaders: Record<string, string> = {},
): NextResponse {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...extraHeaders,
      },
    },
  );
}

/** Resolves all allowed same-origin hosts for CSRF Origin/Referer validation. */
function getAllowedOrigins(request: Request): Set<string> {
  const allowed = new Set<string>();
  const reqHost = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (reqHost) {
    const cleanHost = reqHost.split(",")[0].trim().toLowerCase();
    allowed.add(`https://${cleanHost}`);
    allowed.add(`http://${cleanHost}`);
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (siteUrl) {
    try {
      allowed.add(new URL(siteUrl).origin.toLowerCase());
    } catch {
      // ignore invalid configured URL
    }
  }
  if (process.env.VERCEL_URL) {
    allowed.add(`https://${process.env.VERCEL_URL.trim().toLowerCase()}`);
  }
  allowed.add("https://www.malamahanadu.org");
  allowed.add("https://malamahanadu.org");
  return allowed;
}

/**
 * Verifies same-origin browser Origin/Referer on state-changing mutations (CSRF defense).
 * Non-browser same-origin server/CLI requests without Origin are still gated by admin session cookies.
 */
export function isSameOriginRequest(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  const refererHeader = request.headers.get("referer");
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite && fetchSite.toLowerCase() === "cross-site") {
    return false;
  }

  const allowed = getAllowedOrigins(request);
  if (originHeader) {
    return originHeader !== "null" && allowed.has(originHeader.trim().toLowerCase());
  }
  if (refererHeader) {
    try {
      const refOrigin = new URL(refererHeader).origin.toLowerCase();
      return allowed.has(refOrigin);
    } catch {
      return false;
    }
  }
  return true;
}

export async function requireSameOrigin(
  request: Request,
): Promise<NextResponse | null> {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return null;
  }
  if (!isSameOriginRequest(request)) {
    const route = new URL(request.url).pathname;
    await logSecurityEvent({
      eventType: "CSRF_BLOCKED",
      severity: "high",
      route,
      request,
      detail: `Blocked cross-origin ${method} request`,
    });
    return jsonError("Forbidden: cross-origin request rejected.", 403);
  }
  return null;
}

export async function requireAdmin(
  request: Request,
): Promise<{ username: string } | NextResponse> {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const session = await getSessionFromRequest(request);
  if (!session) {
    const route = new URL(request.url).pathname;
    await logSecurityEvent({
      eventType: "UNAUTHORIZED_ACCESS",
      severity: "warn",
      route,
      request,
      detail: `Unauthenticated admin request (${request.method})`,
    });
    return jsonError("Unauthorized: admin sign-in required.", 401);
  }
  return { username: session.sub };
}

export async function parseJsonBody<T>(
  request: Request,
  maxBytes = DEFAULT_JSON_MAX_BYTES,
): Promise<{ ok: true; data: T } | { ok: false; status: number; error: string }> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLen = Number(contentLengthHeader);
    if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
      return { ok: false, status: 413, error: "Request body exceeds allowed size limit." };
    }
  }

  try {
    const raw = await request.text();
    const byteLength = Buffer.byteLength(raw, "utf8");
    if (byteLength > maxBytes) {
      await logSecurityEvent({
        eventType: "PAYLOAD_TOO_LARGE",
        severity: "warn",
        route: new URL(request.url).pathname,
        request,
        detail: `Rejected payload of ${byteLength} bytes (max ${maxBytes})`,
      });
      return { ok: false, status: 413, error: "Request body exceeds allowed size limit." };
    }
    if (!raw.trim()) {
      return { ok: false, status: 400, error: "Request body cannot be empty." };
    }
    return { ok: true, data: JSON.parse(raw) as T };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON request body." };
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
  sameSite: "lax" | "strict" = "lax",
) {
  return {
    httpOnly,
    sameSite,
    path: "/",
    maxAge: maxAgeSeconds,
    secure: isHttpsRequest(request),
  };
}
