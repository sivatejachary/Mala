import fs from "node:fs";
import path from "node:path";
import { v2 as cloudinary } from "cloudinary";

const PUBLIC_ASSETS_DIR = path.resolve(
  process.cwd(),
  "public",
  "sites",
  "malamahanadu",
);

const ALLOWED_EXTS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".mp4",
  ".webm",
]);

function readConfig() {
  const rawUrl = process.env.CLOUDINARY_URL?.trim();
  if (rawUrl && rawUrl.startsWith("cloudinary://")) {
    const parsed = new URL(rawUrl);
    return {
      cloud_name: parsed.hostname.trim(),
      api_key: decodeURIComponent(parsed.username).trim(),
      api_secret: decodeURIComponent(parsed.password).trim(),
      secure: true,
    };
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Missing CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, or CLOUDINARY_API_SECRET environment variables.",
    );
  }
  return {
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  };
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (ALLOWED_EXTS.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function stripAnalyticsParam(rawUrl) {
  const parsed = new URL(rawUrl);
  parsed.searchParams.delete("_a");
  return parsed.toString();
}

function getOutPathArg() {
  const idx = process.argv.indexOf("--out");
  if (idx !== -1 && process.argv[idx + 1]) {
    return path.resolve(process.cwd(), process.argv[idx + 1]);
  }
  return null;
}

async function uploadWithRetry(filePath, options, maxAttempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await cloudinary.uploader.upload(filePath, options);
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        const delayMs = attempt * 1500;
        console.warn(
          `Retry ${attempt}/${maxAttempts - 1} for ${path.basename(filePath)} in ${delayMs}ms...`,
        );
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
  throw lastError;
}

async function main() {
  cloudinary.config(readConfig());

  if (!fs.existsSync(PUBLIC_ASSETS_DIR)) {
    throw new Error(`Directory not found: ${PUBLIC_ASSETS_DIR}`);
  }

  const files = walkFiles(PUBLIC_ASSETS_DIR);
  const outPath = getOutPathArg();
  const forceAll = process.argv.includes("--force");
  let mapping = {};

  if (outPath && !forceAll && fs.existsSync(outPath)) {
    try {
      mapping = JSON.parse(fs.readFileSync(outPath, "utf8"));
    } catch {
      mapping = {};
    }
  }

  for (const filePath of files) {
    const relFromPublic =
      "/" + path.relative(path.resolve(process.cwd(), "public"), filePath).replaceAll("\\", "/");
    if (!forceAll && typeof mapping[relFromPublic] === "string" && mapping[relFromPublic].startsWith("https://")) {
      continue;
    }

    const relAsset = path.relative(PUBLIC_ASSETS_DIR, filePath).replaceAll("\\", "/");
    const ext = path.extname(filePath).toLowerCase();
    const isVideo = ext === ".mp4" || ext === ".webm";
    const publicId = relAsset.slice(0, -ext.length);

    const uploaded = await uploadWithRetry(filePath, {
      folder: "malamahanadu/site-assets",
      public_id: publicId,
      resource_type: isVideo ? "video" : "image",
      overwrite: true,
      invalidate: true,
    });

    const optimizedUrl = stripAnalyticsParam(
      cloudinary.url(uploaded.public_id, {
        secure: true,
        resource_type: isVideo ? "video" : "image",
        type: "upload",
        version: String(uploaded.version),
        ...(uploaded.format ? { format: uploaded.format } : {}),
        fetch_format: "auto",
        quality: "auto",
        url_analytics: false,
      }),
    );

    mapping[relFromPublic] = optimizedUrl;
    if (outPath) {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(mapping, null, 2) + "\n", "utf8");
    }
    console.log(`Uploaded ${relFromPublic} -> ${optimizedUrl}`);
  }

  console.log(`\nDone. Uploaded/verified ${Object.keys(mapping).length} site assets.`);
}

main().catch((err) => {
  console.error("Cloudinary bulk upload failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
