import crypto from "node:crypto";
import type { SocialMediaType, SocialPlatform } from "@/types/malamahanadu";
import {
  sanitizeExternalHttpsUrl,
  sanitizePlainText,
  type UpsertSocialPostInput,
} from "@/lib/server/social-repository";

const ALLOWED_SOCIAL_HOSTS: Record<string, SocialPlatform> = {
  "instagram.com": "instagram",
  "www.instagram.com": "instagram",
  "facebook.com": "facebook",
  "www.facebook.com": "facebook",
  "m.facebook.com": "facebook",
  "fb.watch": "facebook",
  "youtube.com": "youtube",
  "www.youtube.com": "youtube",
  "m.youtube.com": "youtube",
  "youtu.be": "youtube",
  "x.com": "twitter",
  "www.x.com": "twitter",
  "twitter.com": "twitter",
  "www.twitter.com": "twitter",
};

const AUTHOR_NAMES: Record<SocialPlatform, string> = {
  instagram: "Mala Mahanadu (@malamahanadu_org)",
  facebook: "Malamahanadu.org",
  youtube: "Mala Mahanadu (@Malamahanadu-l5d)",
  twitter: "MALA MAHANADU (@malamahanadu5)",
};

export interface ParsedManualSocialUrl {
  platform: SocialPlatform;
  externalPostId: string;
  originalPostUrl: string;
  embedUrl: string;
  defaultMediaType: SocialMediaType;
  defaultThumbnail: string;
}

function hashId(raw: string): string {
  return crypto.createHash("sha256").update(raw, "utf8").digest("hex").slice(0, 16);
}

/**
 * Validates and normalizes an admin-submitted social URL using a strict
 * HTTPS hostname allowlist to prevent SSRF and unsafe embed schemes.
 */
export function parseOfficialSocialPostUrl(
  rawUrl: string,
): { ok: true; data: ParsedManualSocialUrl } | { ok: false; error: string } {
  const cleaned = rawUrl.trim();
  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    return { ok: false, error: "Please enter a valid https:// social media post URL." };
  }

  if (parsed.protocol !== "https:") {
    return { ok: false, error: "Only HTTPS social media URLs are accepted." };
  }

  const host = parsed.hostname.toLowerCase();
  const platform = ALLOWED_SOCIAL_HOSTS[host];
  if (!platform) {
    return {
      ok: false,
      error:
        "Unsupported domain. Only Instagram, Facebook, YouTube, and X (Twitter) URLs are allowed.",
    };
  }

  if (platform === "youtube") {
    let videoId = parsed.searchParams.get("v") || "";
    if (!videoId && host === "youtu.be") {
      videoId = parsed.pathname.slice(1).split("/")[0] || "";
    }
    if (!videoId) {
      const m = parsed.pathname.match(/^\/(shorts|live|embed)\/([^/?#]+)/i);
      if (m?.[2]) videoId = m[2];
    }
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        ok: false,
        error: "Please enter a specific YouTube video or Shorts URL (watch?v=, youtu.be/, or /shorts/).",
      };
    }
    const isShort = parsed.pathname.toLowerCase().startsWith("/shorts/");
    return {
      ok: true,
      data: {
        platform: "youtube",
        externalPostId: videoId,
        originalPostUrl: isShort
          ? `https://www.youtube.com/shorts/${videoId}`
          : `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
        defaultMediaType: isShort ? "short" : "video",
        defaultThumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      },
    };
  }

  if (platform === "instagram") {
    const match = parsed.pathname.match(/^\/(p|reel|tv)\/([a-zA-Z0-9_-]{4,64})/i);
    if (!match?.[2]) {
      return {
        ok: false,
        error: "Please enter a specific Instagram post or reel URL (/p/... or /reel/...).",
      };
    }
    const kind = match[1].toLowerCase();
    const code = match[2];
    const canonical = `https://www.instagram.com/${kind}/${code}/`;
    return {
      ok: true,
      data: {
        platform: "instagram",
        externalPostId: code,
        originalPostUrl: canonical,
        embedUrl: `${canonical}embed`,
        defaultMediaType: kind === "reel" ? "reel" : "image",
        defaultThumbnail: "",
      },
    };
  }

  if (platform === "twitter") {
    const match = parsed.pathname.match(/\/status\/(\d{5,30})/i);
    if (!match?.[1]) {
      return {
        ok: false,
        error: "Please enter a specific X post URL (e.g. https://x.com/malamahanadu5/status/...).",
      };
    }
    const statusId = match[1];
    return {
      ok: true,
      data: {
        platform: "twitter",
        externalPostId: statusId,
        originalPostUrl: `https://x.com/malamahanadu5/status/${statusId}`,
        embedUrl: `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(statusId)}`,
        defaultMediaType: "text",
        defaultThumbnail: "",
      },
    };
  }

  // Facebook post/reel/video/watch URL
  const canonicalUrl = parsed.toString();
  const isVideo = /\/(videos|reel|watch)\b|fb\.watch/i.test(canonicalUrl);
  return {
    ok: true,
    data: {
      platform: "facebook",
      externalPostId: hashId(canonicalUrl),
      originalPostUrl: canonicalUrl,
      embedUrl: isVideo
        ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(canonicalUrl)}&show_text=false`
        : `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(canonicalUrl)}&show_text=true`,
      defaultMediaType: isVideo ? "video" : "text",
      defaultThumbnail: "",
    },
  };
}

/**
 * Fetches safe public oEmbed metadata (title/author/thumbnail) where free
 * and officially permitted, falling back cleanly to admin-provided text.
 */
export async function buildManualSocialPostInput(input: {
  url: string;
  caption?: string;
  mediaType?: SocialMediaType;
  thumbnailUrl?: string;
  mediaUrls?: string[];
  publishedAt?: string;
  isFeatured?: boolean;
  isPinned?: boolean;
}): Promise<{ ok: true; post: UpsertSocialPostInput } | { ok: false; error: string }> {
  const parsed = parseOfficialSocialPostUrl(input.url);
  if (!parsed.ok) return parsed;

  const { platform, externalPostId, originalPostUrl, embedUrl, defaultMediaType, defaultThumbnail } =
    parsed.data;

  let fetchedCaption = "";
  let fetchedAuthor = AUTHOR_NAMES[platform];
  let fetchedThumb = defaultThumbnail;

  if (platform === "youtube") {
    try {
      const oeRes = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(originalPostUrl)}&format=json`,
        { signal: AbortSignal.timeout(4000), cache: "no-store" },
      );
      if (oeRes.ok) {
        const oe = (await oeRes.json()) as {
          title?: string;
          author_name?: string;
          thumbnail_url?: string;
        };
        fetchedCaption = sanitizePlainText(oe.title, 500);
        if (oe.author_name) fetchedAuthor = sanitizePlainText(oe.author_name, 120);
        const safeOeThumb = sanitizeExternalHttpsUrl(oe.thumbnail_url);
        if (safeOeThumb) fetchedThumb = safeOeThumb;
      }
    } catch {
      // keep deterministic thumbnail & admin caption
    }
  } else if (platform === "twitter") {
    try {
      const oeRes = await fetch(
        `https://publish.twitter.com/oembed?url=${encodeURIComponent(originalPostUrl)}&omit_script=true`,
        { signal: AbortSignal.timeout(4000), cache: "no-store" },
      );
      if (oeRes.ok) {
        const oe = (await oeRes.json()) as { html?: string; author_name?: string };
        if (oe.author_name) fetchedAuthor = sanitizePlainText(oe.author_name, 120);
        if (oe.html) {
          const textFromP = oe.html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "";
          fetchedCaption = sanitizePlainText(textFromP, 2000);
        }
      }
    } catch {
      // keep admin caption
    }
  }

  const finalCaption = sanitizePlainText(input.caption, 4000) || fetchedCaption;
  const finalThumb = sanitizeExternalHttpsUrl(input.thumbnailUrl) || fetchedThumb;
  const extraMediaUrls = (input.mediaUrls ?? [])
    .map((u) => sanitizeExternalHttpsUrl(u))
    .filter(Boolean);
  const mediaUrls =
    extraMediaUrls.length > 0 ? extraMediaUrls : finalThumb ? [finalThumb] : [];
  const publishedIso =
    input.publishedAt && !Number.isNaN(Date.parse(input.publishedAt))
      ? new Date(input.publishedAt).toISOString()
      : new Date().toISOString();

  return {
    ok: true,
    post: {
      platform,
      externalPostId,
      authorName: fetchedAuthor,
      caption: finalCaption,
      mediaType: input.mediaType || defaultMediaType,
      mediaUrls,
      thumbnailUrl: finalThumb,
      originalPostUrl,
      embedUrl,
      publishedAt: publishedIso,
      sourceKind: "manual_url",
      isFeatured: Boolean(input.isFeatured),
      isPinned: Boolean(input.isPinned),
    },
  };
}
