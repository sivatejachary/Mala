import crypto from "node:crypto";
import {
  v2 as cloudinary,
  type UploadApiOptions,
  type UploadApiResponse,
} from "cloudinary";

export interface CloudinaryUploadResult {
  url: string;
  secureUrl: string;
  publicId: string;
  resourceType: "image" | "video" | "raw" | "auto";
  format: string;
  bytes: number;
  width?: number;
  height?: number;
}

interface ParsedCloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

const IMAGE_DATA_URL_RE =
  /^data:image\/(jpeg|jpg|png|webp|gif);base64,([A-Za-z0-9+/=]+)$/i;

function isRealSecretValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (
    /^\*+$/.test(trimmed) ||
    trimmed.includes("<your_api_secret>") ||
    trimmed.includes("your-api-secret") ||
    trimmed === "changeme"
  ) {
    return false;
  }
  return true;
}

function readCloudinaryConfig(): ParsedCloudinaryConfig | null {
  const rawUrl = process.env.CLOUDINARY_URL?.trim();
  if (rawUrl && rawUrl.startsWith("cloudinary://")) {
    try {
      const parsed = new URL(rawUrl);
      const cloudName = parsed.hostname.trim();
      const apiKey = decodeURIComponent(parsed.username).trim();
      const apiSecret = decodeURIComponent(parsed.password).trim();
      if (
        cloudName &&
        apiKey &&
        isRealSecretValue(apiSecret) &&
        !cloudName.startsWith("<") &&
        !apiKey.startsWith("<")
      ) {
        return { cloudName, apiKey, apiSecret };
      }
    } catch {
      // Fall through to discrete env variables.
    }
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !isRealSecretValue(apiSecret)) {
    return null;
  }

  return { cloudName, apiKey, apiSecret };
}

export function isCloudinaryConfigured(): boolean {
  return readCloudinaryConfig() !== null;
}

function configureCloudinaryClient(): ParsedCloudinaryConfig {
  const cfg = readCloudinaryConfig();
  if (!cfg) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET (or CLOUDINARY_URL).",
    );
  }

  cloudinary.config({
    cloud_name: cfg.cloudName,
    api_key: cfg.apiKey,
    api_secret: cfg.apiSecret,
    secure: true,
  });

  return cfg;
}

function stripAnalyticsParam(rawUrl: string): string {
  const parsed = new URL(rawUrl);
  parsed.searchParams.delete("_a");
  return parsed.toString();
}

export function buildOptimizedAssetUrl(result: UploadApiResponse): string {
  const format = result.format?.trim();
  if (result.resource_type === "video") {
    return stripAnalyticsParam(
      cloudinary.url(result.public_id, {
        secure: true,
        resource_type: "video",
        type: "upload",
        version: String(result.version),
        ...(format ? { format } : {}),
        fetch_format: "auto",
        quality: "auto",
        url_analytics: false,
      }),
    );
  }

  if (result.resource_type === "image") {
    return stripAnalyticsParam(
      cloudinary.url(result.public_id, {
        secure: true,
        resource_type: "image",
        type: "upload",
        version: String(result.version),
        ...(format ? { format } : {}),
        fetch_format: "auto",
        quality: "auto",
        url_analytics: false,
      }),
    );
  }

  return result.secure_url;
}

export async function uploadBufferToCloudinary(options: {
  buffer: Buffer;
  folder: string;
  resourceType: "image" | "video" | "auto";
  publicId?: string;
  tags?: string[];
}): Promise<CloudinaryUploadResult> {
  configureCloudinaryClient();

  const generatedPublicId =
    options.publicId ||
    `mm-${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;

  const uploadOptions: UploadApiOptions = {
    folder: options.folder,
    public_id: generatedPublicId,
    resource_type: options.resourceType,
    type: "upload",
    overwrite: false,
    unique_filename: false,
    ...(options.tags?.length ? { tags: options.tags } : {}),
  };

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Cloudinary upload timed out."));
    }, 30_000);

    const stream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, uploadResult) => {
        clearTimeout(timer);
        if (error || !uploadResult) {
          reject(
            error instanceof Error
              ? error
              : new Error(error?.message || "Cloudinary upload failed."),
          );
          return;
        }
        resolve(uploadResult);
      },
    );

    stream.end(options.buffer);
  });

  return {
    url: buildOptimizedAssetUrl(result),
    secureUrl: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    format: result.format,
    bytes: result.bytes,
    width: result.width,
    height: result.height,
  };
}

/**
 * Extracts a managed Cloudinary public_id ONLY from assets inside the portal's
 * mutable upload folders (never touching shared seeded brand assets).
 */
export function extractManagedCloudinaryAsset(
  rawUrl: string,
): { publicId: string; resourceType: "image" | "video" } | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.hostname.toLowerCase() !== "res.cloudinary.com") return null;
    const match =
      /\/(image|video)\/upload\/(?:[^/]+\/)*?(malamahanadu\/(?:admin-images|admin-videos)\/[a-zA-Z0-9_-]{3,120})(?:\.[a-z0-9]+)?$/i.exec(
        parsed.pathname,
      );
    if (!match) return null;
    return {
      resourceType: match[1].toLowerCase() === "video" ? "video" : "image",
      publicId: match[2],
    };
  } catch {
    return null;
  }
}

/**
 * Deletes an uploaded Cloudinary asset (server-side only; callers must enforce requireAdmin).
 */
export async function destroyCloudinaryAsset(
  publicId: string,
  resourceType: "image" | "video" = "image",
): Promise<boolean> {
  if (!/^malamahanadu\/(?:admin-images|admin-videos|members)\/[a-zA-Z0-9_-]{3,120}$/.test(publicId)) {
    return false;
  }
  configureCloudinaryClient();
  const res = (await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    invalidate: true,
  })) as { result?: string };
  return res?.result === "ok" || res?.result === "not found";
}

export function buildSignedAssetSignature(
  secret: string,
  filename: string,
  expiresEpochSec: number,
): string {
  return crypto
    .createHmac("sha256", secret)
    .update(`asset:${filename}:${expiresEpochSec}`)
    .digest("base64url");
}

export function verifySignedAssetSignature(
  secret: string,
  filename: string,
  expiresRaw: string | null,
  sigRaw: string | null,
): boolean {
  if (!secret || !expiresRaw || !sigRaw || !/^\d{10,13}$/.test(expiresRaw)) {
    return false;
  }
  const expiresSec = Number.parseInt(expiresRaw, 10);
  if (!Number.isFinite(expiresSec) || expiresSec < Math.floor(Date.now() / 1000)) {
    return false;
  }
  const expected = buildSignedAssetSignature(secret, filename, expiresSec);
  const a = crypto.createHash("sha256").update(sigRaw, "utf8").digest();
  const b = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}

export async function uploadDataUrlToCloudinary(options: {
  dataUrl: string;
  folder: string;
  publicId?: string;
  tags?: string[];
}): Promise<CloudinaryUploadResult> {
  const match = IMAGE_DATA_URL_RE.exec(options.dataUrl.trim());
  if (!match) {
    throw new Error("Only base64 image data URLs are permitted.");
  }

  const buffer = Buffer.from(match[2], "base64");
  return uploadBufferToCloudinary({
    buffer,
    folder: options.folder,
    resourceType: "image",
    publicId: options.publicId,
    tags: options.tags,
  });
}
