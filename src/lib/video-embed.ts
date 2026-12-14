export interface VideoEmbedInfo {
  isDirectVideo: boolean;
  embedSrc: string;
}

/**
 * Normalizes direct MP4/WebM/local files and YouTube (watch, shorts, live, youtu.be)
 * URLs into safe playable video or iframe embed sources.
 */
export function getVideoEmbedInfo(src: string): VideoEmbedInfo {
  const cleaned = src.trim();
  if (
    /\.(mp4|webm|ogg)(\?|#|$)/i.test(cleaned) ||
    cleaned.startsWith("/sites/") ||
    cleaned.startsWith("/api/uploads/")
  ) {
    return { isDirectVideo: true, embedSrc: cleaned };
  }

  try {
    const parsed = new URL(cleaned);
    const host = parsed.hostname.toLowerCase();

    if (host.includes("youtube.com")) {
      const watchId = parsed.searchParams.get("v");
      if (watchId) {
        return {
          isDirectVideo: false,
          embedSrc: `https://www.youtube.com/embed/${encodeURIComponent(watchId)}?autoplay=1`,
        };
      }
      const pathMatch = parsed.pathname.match(/^\/(shorts|live|embed)\/([^/?#]+)/i);
      if (pathMatch?.[2]) {
        return {
          isDirectVideo: false,
          embedSrc: `https://www.youtube.com/embed/${encodeURIComponent(pathMatch[2])}?autoplay=1`,
        };
      }
    }

    if (host === "youtu.be" && parsed.pathname.length > 1) {
      const vidId = parsed.pathname.slice(1).split("/")[0];
      if (vidId) {
        return {
          isDirectVideo: false,
          embedSrc: `https://www.youtube.com/embed/${encodeURIComponent(vidId)}?autoplay=1`,
        };
      }
    }
  } catch {
    // Ignore malformed URLs and fall back safely
  }

  return { isDirectVideo: false, embedSrc: cleaned };
}
