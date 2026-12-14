import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export interface LiveSocialPostItem {
  id: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnail?: string;
}

export interface SocialChannelFeedResult {
  url: string;
  handle: string;
  items: LiveSocialPostItem[];
}

export interface SocialFeedsResponse {
  channels: {
    facebook: SocialChannelFeedResult;
    twitter: SocialChannelFeedResult;
    instagram: SocialChannelFeedResult;
    youtube: SocialChannelFeedResult;
  };
  fetchedAt: string;
}

const YOUTUBE_CHANNEL_ID = "UChxueGcS0DenFuHBmzUEkYg";
const YOUTUBE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const X_SYNDICATION_URL =
  "https://syndication.twitter.com/srv/timeline-profile/screen-name/malamahanadu5";

const FETCH_TIMEOUT_MS = 4000;

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function toSafeHttpsUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

async function fetchYoutubePosts(): Promise<LiveSocialPostItem[]> {
  try {
    const res = await fetch(YOUTUBE_RSS_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 4);

    const items: LiveSocialPostItem[] = [];
    for (const entry of entries) {
      const block = entry[1];
      const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() ?? "";
      const titleRaw = block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? "";
      const publishedRaw = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? "";
      const linkHref = block.match(/<link[^>]+rel=["']alternate["'][^>]+href=["']([^"']+)["']/)?.[1];

      if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) continue;
      const safeUrl =
        toSafeHttpsUrl(linkHref) ?? `https://www.youtube.com/watch?v=${videoId}`;

      items.push({
        id: videoId,
        title: decodeXmlEntities(titleRaw) || "YouTube Video",
        publishedAt: publishedRaw ? publishedRaw.slice(0, 10) : "",
        url: safeUrl,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      });
    }
    return items;
  } catch {
    return [];
  }
}

async function fetchXPosts(): Promise<LiveSocialPostItem[]> {
  try {
    const res = await fetch(X_SYNDICATION_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const html = await res.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match?.[1]) return [];

    const parsed = JSON.parse(match[1]) as {
      props?: {
        pageProps?: {
          timeline?: {
            entries?: Array<{
              content?: {
                tweet?: {
                  id_str?: string;
                  full_text?: string;
                  text?: string;
                  created_at?: string;
                  entities?: {
                    media?: Array<{ media_url_https?: string }>;
                  };
                };
              };
            }>;
          };
        };
      };
    };

    const rawEntries = parsed?.props?.pageProps?.timeline?.entries ?? [];
    const items: LiveSocialPostItem[] = [];
    for (const entry of rawEntries) {
      const tweet = entry?.content?.tweet;
      const id = tweet?.id_str?.trim() ?? "";
      const body = (tweet?.full_text || tweet?.text || "").trim();
      if (!/^\d{5,30}$/.test(id) || !body) continue;

      const mediaThumb = toSafeHttpsUrl(tweet?.entities?.media?.[0]?.media_url_https);
      items.push({
        id,
        title: body,
        publishedAt: tweet?.created_at
          ? new Date(tweet.created_at).toISOString().slice(0, 10)
          : "",
        url: `https://x.com/malamahanadu5/status/${id}`,
        ...(mediaThumb ? { thumbnail: mediaThumb } : {}),
      });
      if (items.length >= 4) break;
    }
    return items;
  } catch {
    return [];
  }
}

export async function GET() {
  const [youtubeItems, twitterItems] = await Promise.all([
    fetchYoutubePosts(),
    fetchXPosts(),
  ]);

  const payload: SocialFeedsResponse = {
    channels: {
      facebook: {
        url: "https://www.facebook.com/malamahanadu.org",
        handle: "@malamahanadu.org",
        items: [],
      },
      twitter: {
        url: "https://x.com/malamahanadu5",
        handle: "@malamahanadu5",
        items: twitterItems,
      },
      instagram: {
        url: "https://www.instagram.com/malamahanadu_org/",
        handle: "@malamahanadu_org",
        items: [],
      },
      youtube: {
        url: "https://www.youtube.com/@Malamahanadu-l5d",
        handle: "@Malamahanadu-l5d",
        items: youtubeItems,
      },
    },
    fetchedAt: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
