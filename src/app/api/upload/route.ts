import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUploadsDir } from "@/lib/server/db";
import { jsonError, jsonOk, requireAdmin } from "@/lib/server/http";

export const runtime = "nodejs";

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const VIDEO_TYPES: Record<string, string> = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
};

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 45 * 1024 * 1024;

export async function POST(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const formData = await request.formData();
    const entry = formData.get("file");
    if (!(entry instanceof File)) {
      return jsonError("Please select an image or video file to upload.", 400);
    }

    const mime = (entry.type || "").toLowerCase();
    const originalExt = path.extname(entry.name || "").toLowerCase();
    const isVideo =
      Boolean(VIDEO_TYPES[mime]) ||
      originalExt === ".mp4" ||
      originalExt === ".webm";
    const isImage =
      Boolean(IMAGE_TYPES[mime]) ||
      [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(originalExt);

    if (!isImage && !isVideo) {
      return jsonError(
        "Unsupported file type. Upload JPG, PNG, WebP, GIF, MP4, or WebM.",
        400,
      );
    }

    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (entry.size <= 0 || entry.size > maxBytes) {
      return jsonError(
        isVideo
          ? "Video must be 45 MB or smaller."
          : "Image must be 10 MB or smaller.",
        400,
      );
    }

    const ext =
      VIDEO_TYPES[mime] ||
      IMAGE_TYPES[mime] ||
      (originalExt === ".jpeg" ? ".jpg" : originalExt) ||
      ".bin";

    const filename = `mm-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const uploadsDir = getUploadsDir();
    fs.mkdirSync(uploadsDir, { recursive: true });

    const buffer = Buffer.from(await entry.arrayBuffer());
    fs.writeFileSync(path.join(uploadsDir, filename), buffer);

    return jsonOk(
      {
        url: `/api/uploads/${filename}`,
        filename,
        mediaType: isVideo ? "video" : "image",
        size: entry.size,
      },
      201,
    );
  } catch {
    return jsonError("Failed to upload file.", 500);
  }
}
