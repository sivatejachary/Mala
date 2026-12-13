import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { getUploadsDir } from "@/lib/server/db";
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
      host.endsWith(".vercel.app") ||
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
    logSecurityEvent({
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

  const uploadsRoot = path.resolve(getUploadsDir());
  const fullPath = path.resolve(uploadsRoot, safeName);
  if (!fullPath.startsWith(uploadsRoot + path.sep)) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  let stat: fs.Stats;
  try {
    stat = await fs.promises.stat(fullPath);
  } catch {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  if (!stat.isFile()) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  const ext = path.extname(safeName).toLowerCase();
  const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
  const totalSize = stat.size;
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

    const chunkSize = end - start + 1;
    const buffer = Buffer.alloc(chunkSize);
    const fd = fs.openSync(fullPath, "r");
    try {
      fs.readSync(fd, buffer, 0, chunkSize, start);
    } finally {
      fs.closeSync(fd);
    }

    return new NextResponse(buffer, {
      status: 206,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(chunkSize),
        "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        "Accept-Ranges": "bytes",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
        "Cross-Origin-Resource-Policy": "same-site",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const stream = Readable.toWeb(
    fs.createReadStream(fullPath),
  ) as ReadableStream<Uint8Array>;
  return new NextResponse(stream, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(totalSize),
      "Accept-Ranges": "bytes",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cross-Origin-Resource-Policy": "same-site",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
