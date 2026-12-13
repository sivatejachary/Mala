import crypto from "node:crypto";
import path from "node:path";
import { NextResponse } from "next/server";
import { jsonError, jsonOk, parseJsonBody, requireAdmin } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { saveUploadedFile } from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";

export const runtime = "nodejs";

const IMAGE_EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const VIDEO_EXT_BY_MIME: Record<string, string> = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
};

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const VIDEO_EXTS = new Set([".mp4", ".webm"]);

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_VIDEO_BYTES = 4 * 1024 * 1024;

function matchesSignature(buf: Buffer, ext: string): boolean {
  if (buf.length < 12) return false;
  if (ext === ".jpg" || ext === ".jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === ".png") {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (ext === ".gif") {
    const hdr = buf.subarray(0, 6).toString("ascii");
    return hdr === "GIF87a" || hdr === "GIF89a";
  }
  if (ext === ".webp") {
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (ext === ".mp4") {
    return buf.subarray(4, 8).toString("ascii") === "ftyp";
  }
  if (ext === ".webm") {
    return (
      buf[0] === 0x1a &&
      buf[1] === 0x45 &&
      buf[2] === 0xdf &&
      buf[3] === 0xa3
    );
  }
  return false;
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const rl = await consumeRateLimit(request, {
    name: "admin-upload",
    maxAttempts: 20,
    windowMs: 10 * 60_000,
    blockDurationMs: 10 * 60_000,
  });
  if (!rl.allowed) {
    return jsonError(
      "Upload rate limit exceeded. Please wait before uploading more files.",
      429,
      { "Retry-After": String(rl.retryAfterSec) },
    );
  }

  try {
    const formData = await request.formData();
    const entry = formData.get("file");
    if (!(entry instanceof File)) {
      return jsonError("Please select an image or video file to upload.", 400);
    }

    const mime = (entry.type || "").toLowerCase();
    const originalExt = path.extname(entry.name || "").toLowerCase();

    const mimeVideoExt = VIDEO_EXT_BY_MIME[mime];
    const mimeImageExt = IMAGE_EXT_BY_MIME[mime];

    const isVideo =
      Boolean(mimeVideoExt) && (!originalExt || VIDEO_EXTS.has(originalExt));
    const isImage =
      Boolean(mimeImageExt) && (!originalExt || IMAGE_EXTS.has(originalExt));

    const inferredExt =
      mimeVideoExt ||
      mimeImageExt ||
      (IMAGE_EXTS.has(originalExt)
        ? originalExt
        : VIDEO_EXTS.has(originalExt)
          ? originalExt
          : "");

    if (!isVideo && !isImage && !(!mime && inferredExt)) {
      await logSecurityEvent({
        eventType: "UPLOAD_REJECTED",
        severity: "warn",
        route: "/api/upload",
        request,
        detail: `Rejected unsupported MIME/extension (${mime || "none"})`,
      });
      return jsonError(
        "Unsupported or mismatched file type. Upload JPG, PNG, WebP, GIF, MP4, or WebM.",
        400,
      );
    }

    const resolvedIsVideo =
      Boolean(mimeVideoExt) || (!mime && VIDEO_EXTS.has(originalExt));
    const maxBytes = resolvedIsVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (entry.size <= 0 || entry.size > maxBytes) {
      await logSecurityEvent({
        eventType: "UPLOAD_REJECTED",
        severity: "warn",
        route: "/api/upload",
        request,
        detail: `Rejected oversized upload (${entry.size} bytes)`,
      });
      return jsonError(
        "File must be 4 MB or smaller for database upload.",
        400,
      );
    }

    const ext =
      mimeVideoExt ||
      mimeImageExt ||
      (originalExt === ".jpeg" ? ".jpg" : originalExt);
    if (!ext) {
      return jsonError("Could not determine valid file extension.", 400);
    }

    const buffer = Buffer.from(await entry.arrayBuffer());
    if (buffer.length <= 0 || buffer.length > maxBytes) {
      await logSecurityEvent({
        eventType: "UPLOAD_REJECTED",
        severity: "warn",
        route: "/api/upload",
        request,
        detail: `Rejected spoofed upload size (${buffer.length} bytes)`,
      });
      return jsonError("File must be 4 MB or smaller for database upload.", 400);
    }
    if (!matchesSignature(buffer, ext)) {
      await logSecurityEvent({
        eventType: "UPLOAD_REJECTED",
        severity: "high",
        route: "/api/upload",
        request,
        detail: `Rejected magic-byte mismatch for extension ${ext}`,
      });
      return jsonError("File content does not match the declared media type.", 400);
    }

    const filename = `mm-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const resolvedMime = MIME_BY_EXT[ext] || "application/octet-stream";
    const { isCloudinaryConfigured, uploadBufferToCloudinary } = await import(
      "@/lib/server/cloudinary"
    );

    let publicUrl = `/api/uploads/${filename}`;
    let storage: "cloudinary" | "postgres" = "postgres";
    let cloudinaryPublicId: string | undefined;

    if (isCloudinaryConfigured()) {
      const uploaded = await uploadBufferToCloudinary({
        buffer,
        folder: resolvedIsVideo
          ? "malamahanadu/admin-videos"
          : "malamahanadu/admin-images",
        resourceType: resolvedIsVideo ? "video" : "image",
        tags: ["malamahanadu", "admin-upload"],
      });
      publicUrl = uploaded.url;
      cloudinaryPublicId = uploaded.publicId;
      storage = "cloudinary";
    } else {
      await saveUploadedFile({
        filename,
        mimeType: resolvedMime,
        sizeBytes: buffer.length,
        content: buffer,
      });
    }

    await logSecurityEvent({
      eventType: "ADMIN_ACTION",
      severity: "info",
      route: "/api/upload",
      request,
      detail: `Uploaded ${cloudinaryPublicId || filename} (${buffer.length} bytes via ${storage}) by ${auth.username}`,
    });

    return jsonOk(
      {
        url: publicUrl,
        filename,
        publicId: cloudinaryPublicId,
        storage,
        mediaType: resolvedIsVideo ? "video" : "image",
        size: entry.size,
      },
      201,
      { privateNoStore: true },
    );
  } catch {
    return jsonError("Failed to upload file.", 500);
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const parsed = await parseJsonBody<{
    publicId?: string;
    resourceType?: string;
  }>(request, 8 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const publicId =
    typeof parsed.data?.publicId === "string" ? parsed.data.publicId.trim() : "";
  const resourceType =
    parsed.data?.resourceType === "video" ? "video" : "image";

  if (
    !/^malamahanadu\/(?:admin-images|admin-videos)\/[a-zA-Z0-9_-]{3,120}$/.test(
      publicId,
    )
  ) {
    return jsonError("Invalid or protected Cloudinary publicId.", 400);
  }

  const { destroyCloudinaryAsset, isCloudinaryConfigured } = await import(
    "@/lib/server/cloudinary"
  );
  if (!isCloudinaryConfigured()) {
    return jsonError("Cloudinary storage is not configured.", 503);
  }

  const deleted = await destroyCloudinaryAsset(publicId, resourceType);
  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "warn",
    route: "/api/upload",
    request,
    detail: `Deleted Cloudinary asset '${publicId}' (${deleted ? "ok" : "skipped"}) by ${auth.username}`,
  });

  return jsonOk({ deleted, publicId }, 200, { privateNoStore: true });
}
