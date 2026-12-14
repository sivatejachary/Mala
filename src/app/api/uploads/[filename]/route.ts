import path from "node:path";
import { NextResponse } from "next/server";
import { getSessionFromRequest, getSessionSecret } from "@/lib/server/auth";
import { verifySignedAssetSignature } from "@/lib/server/cloudinary";
import { getUploadedFile } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const SAFE_FILENAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;

function isAllowedCrossSiteAssetReferer(refererRaw: string | null): boolean {
  if (!refererRaw) return false;
  try {
    const host = new URL(refererRaw).hostname.toLowerCase();
    return (
      host === "malamahanadu.org" ||
      host === "www.malamahanadu.org" ||
      host === "mala-nu.vercel.app" ||
      /^mala-[a-z0-9-]+-shiva-s-projects27\.vercel\.app$/.test(host) ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith("google.com") ||
      host.endsWith("google.co.in") ||
      host.endsWith("bing.com") ||
      host.endsWith("facebook.com") ||
      host === "t.co" ||
      host.endsWith("whatsapp.com")
    );
  } catch {
    return false;
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  const fetchMode = request.headers.get("sec-fetch-mode")?.toLowerCase();
  if (
    fetchSite === "cross-site" &&
    fetchMode !== "navigate" &&
    !isAllowedCrossSiteAssetReferer(request.headers.get("referer"))
  ) {
    await logSecurityEvent({
      eventType: "HOTLINK_BLOCKED",
      severity: "warn",
      route: "/api/uploads/[filename]",
      request,
      detail: "Blocked cross-site media hotlink attempt on /api/uploads",
    });
    return NextResponse.json({ error: "Forbidden hotlink." }, { status: 403 });
  }

  const { filename } = await params;
  const safeName = path.basename(filename || "");
  if (!SAFE_FILENAME_RE.test(safeName) || safeName.includes("..")) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  const isPrivateAsset = safeName.startsWith("priv-");
  if (isPrivateAsset) {
    const reqUrl = new URL(request.url);
    const exp = reqUrl.searchParams.get("exp");
    const sig = reqUrl.searchParams.get("sig");
    const secret = await getSessionSecret();
    const validSig = verifySignedAssetSignature(secret, safeName, exp, sig);
    if (!validSig) {
      const adminSession = await getSessionFromRequest(request);
      if (!adminSession) {
        await logSecurityEvent({
          eventType: "UNAUTHORIZED_ACCESS",
          severity: "warn",
          route: "/api/uploads/[filename]",
          request,
          detail: "Blocked unsigned access to private upload resource",
        });
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }
    }
  }

  const record = await getUploadedFile(safeName);
  if (!record) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  const assetCacheControl = isPrivateAsset
    ? "private, no-store, max-age=0"
    : "public, max-age=31536000, immutable";

  const ext = path.extname(safeName).toLowerCase();
  const contentType = record.mimeType || MIME_BY_EXT[ext] || "application/octet-stream";
  const data = record.content;
  const totalSize = data.length;
  const rangeHeader = request.headers.get("range");

  if (rangeHeader && rangeHeader.startsWith("bytes=")) {
    const spec = rangeHeader.replace("bytes=", "").split(",")[0].trim();
    const dashIdx = spec.indexOf("-");
    if (dashIdx === -1) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${totalSize}` },
      });
    }

    const startStr = spec.slice(0, dashIdx).trim();
    const endStr = spec.slice(dashIdx + 1).trim();

    let start: number;
    let end: number;
    if (startStr === "") {
      const suffixLen = /^\d+$/.test(endStr) ? Number.parseInt(endStr, 10) : -1;
      if (suffixLen <= 0 || totalSize === 0) {
        return new NextResponse(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${totalSize}` },
        });
      }
      start = Math.max(0, totalSize - suffixLen);
      end = totalSize - 1;
    } else {
      if (!/^\d+$/.test(startStr) || (endStr !== "" && !/^\d+$/.test(endStr))) {
        return new NextResponse(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${totalSize}` },
        });
      }
      start = Number.parseInt(startStr, 10);
      end = endStr ? Math.min(Number.parseInt(endStr, 10), totalSize - 1) : totalSize - 1;
    }

    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      start >= totalSize ||
      start > end
    ) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${totalSize}` },
      });
    }

    const slice = data.subarray(start, end + 1);
    return new NextResponse(new Uint8Array(slice), {
      status: 206,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(slice.length),
        "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        "Accept-Ranges": "bytes",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
        "Cross-Origin-Resource-Policy": "same-site",
        "Cache-Control": assetCacheControl,
      },
    });
  }

  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(totalSize),
      "Accept-Ranges": "bytes",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cross-Origin-Resource-Policy": "same-site",
      "Cache-Control": assetCacheControl,
    },
  });
}
