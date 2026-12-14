import type {
  SocialAccountRecord,
  SocialConnectionStatus,
  SocialMediaType,
  SocialPlatform,
} from "@/types/malamahanadu";
import { getDb } from "@/lib/server/db";
import {
  appendSocialSyncLog,
  countActiveSocialPostsByPlatform,
  listSocialAccounts,
  sanitizeExternalHttpsUrl,
  sanitizePlainText,
  updateSocialAccountSyncState,
  upsertSyncedSocialPosts,
  type UpsertSocialPostInput,
} from "@/lib/server/social-repository";

export const AUTO_SYNC_INTERVAL_MS = 15 * 60 * 1000;
const PLATFORM_TIMEOUT_MS = 5000;
const DEFAULT_YOUTUBE_CHANNEL_ID = "UChxueGcS0DenFuHBmzUEkYg";

interface PlatformSyncOutcome {
  platform: SocialPlatform;
  status: "success" | "partial" | "skipped" | "error";
  connectionStatus: SocialConnectionStatus;
  fetchedCount: number;
  upsertedCount: number;
  removedCount: number;
  errorMessage: string;
}

declare global {
  var __mmSocialAutoSyncInFlight: Promise<PlatformSyncOutcome[]> | undefined;
  var __mmSocialLastAutoCheckAt: number | undefined;
}

function parseIsoDurationSeconds(isoDuration: string | undefined): number | null {
  if (!isoDuration) return null;
  const match = isoDuration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return null;
  const hours = Number.parseInt(match[1] || "0", 10);
  const mins = Number.parseInt(match[2] || "0", 10);
  const secs = Number.parseInt(match[3] || "0", 10);
  return hours * 3600 + mins * 60 + secs;
}

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

async function resolveYoutubeChannelId(
  account: SocialAccountRecord,
  apiKey?: string,
): Promise<string> {
  if (account.channelId) return account.channelId;

  if (apiKey) {
    try {
      const handleClean = account.handle.replace(/^@/, "");
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=id&forHandle=${encodeURIComponent(handleClean)}&key=${encodeURIComponent(apiKey)}`,
        { signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS), cache: "no-store" },
      );
      if (res.ok) {
        const json = (await res.json()) as { items?: Array<{ id?: string }> };
        const id = json.items?.[0]?.id?.trim();
        if (id && /^UC[a-zA-Z0-9_-]+$/.test(id)) return id;
      }
    } catch {
      // Fall back safely to default channel ID
    }
  }

  return DEFAULT_YOUTUBE_CHANNEL_ID;
}

async function syncYouTube(account: SocialAccountRecord): Promise<{
  posts: UpsertSocialPostInput[];
  reconcileMissing: boolean;
  connectionStatus: SocialConnectionStatus;
  syncMode: string;
  channelId: string;
  errorMessage: string;
}> {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  const channelId = await resolveYoutubeChannelId(account, apiKey);

  // 1. Official YouTube Data API v3 when YOUTUBE_API_KEY is configured
  if (apiKey) {
    try {
      const chRes = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&id=${encodeURIComponent(channelId)}&key=${encodeURIComponent(apiKey)}`,
        { signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS), cache: "no-store" },
      );

      if (chRes.status === 403 || chRes.status === 429) {
        return {
          posts: [],
          reconcileMissing: false,
          connectionStatus: "rate_limited",
          syncMode: "youtube_data_api_v3",
          channelId,
          errorMessage: `YouTube Data API v3 quota or permission response (${chRes.status})`,
        };
      }

      if (chRes.ok) {
        const chData = (await chRes.json()) as {
          items?: Array<{
            snippet?: { title?: string };
            contentDetails?: { relatedPlaylists?: { uploads?: string } };
          }>;
        };
        const uploadsPlaylist = chData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
        const channelTitle = chData.items?.[0]?.snippet?.title || account.profileName;

        if (uploadsPlaylist) {
          const plRes = await fetch(
            `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=24&playlistId=${encodeURIComponent(uploadsPlaylist)}&key=${encodeURIComponent(apiKey)}`,
            { signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS), cache: "no-store" },
          );
          if (plRes.ok) {
            const plData = (await plRes.json()) as {
              items?: Array<{
                snippet?: {
                  title?: string;
                  description?: string;
                  publishedAt?: string;
                  thumbnails?: {
                    maxres?: { url?: string };
                    high?: { url?: string };
                    medium?: { url?: string };
                  };
                };
                contentDetails?: { videoId?: string; videoPublishedAt?: string };
              }>;
            };

            const videoIds = (plData.items ?? [])
              .map((i) => i.contentDetails?.videoId ?? "")
              .filter((v) => /^[a-zA-Z0-9_-]{6,20}$/.test(v));

            const durationMap = new Map<string, number>();
            if (videoIds.length > 0) {
              const vidRes = await fetch(
                `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${encodeURIComponent(videoIds.join(","))}&key=${encodeURIComponent(apiKey)}`,
                { signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS), cache: "no-store" },
              );
              if (vidRes.ok) {
                const vidData = (await vidRes.json()) as {
                  items?: Array<{ id?: string; contentDetails?: { duration?: string } }>;
                };
                for (const item of vidData.items ?? []) {
                  const sec = parseIsoDurationSeconds(item.contentDetails?.duration);
                  if (item.id && sec !== null) durationMap.set(item.id, sec);
                }
              }
            }

            const posts: UpsertSocialPostInput[] = [];
            for (const item of plData.items ?? []) {
              const videoId = item.contentDetails?.videoId ?? "";
              if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) continue;
              const title = sanitizePlainText(item.snippet?.title, 300);
              const desc = sanitizePlainText(item.snippet?.description, 3200);
              const duration = durationMap.get(videoId);
              const isShort =
                (duration !== undefined && duration <= 60) ||
                /#shorts\b/i.test(`${title} ${desc}`);
              const thumb =
                sanitizeExternalHttpsUrl(item.snippet?.thumbnails?.maxres?.url) ||
                sanitizeExternalHttpsUrl(item.snippet?.thumbnails?.high?.url) ||
                sanitizeExternalHttpsUrl(item.snippet?.thumbnails?.medium?.url) ||
                `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

              posts.push({
                platform: "youtube",
                externalPostId: videoId,
                authorName: channelTitle,
                caption: desc ? `${title}\n\n${desc}` : title,
                mediaType: isShort ? "short" : "video",
                mediaUrls: [thumb],
                thumbnailUrl: thumb,
                originalPostUrl: isShort
                  ? `https://www.youtube.com/shorts/${videoId}`
                  : `https://www.youtube.com/watch?v=${videoId}`,
                embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
                publishedAt:
                  item.contentDetails?.videoPublishedAt ||
                  item.snippet?.publishedAt ||
                  new Date().toISOString(),
                sourceKind: "api_sync",
              });
            }

            return {
              posts,
              reconcileMissing: true,
              connectionStatus: "connected",
              syncMode: "youtube_data_api_v3",
              channelId,
              errorMessage: "",
            };
          }
        }
      }
    } catch {
      // Fall back cleanly to free official Atom RSS if API transient error occurs
    }
  }

  // 2. Official Free YouTube Channel RSS Feed (zero API key / zero cost)
  const rssRes = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
    { signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS), cache: "no-store" },
  );
  if (!rssRes.ok) {
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: "error",
      syncMode: "public_rss",
      channelId,
      errorMessage: `YouTube channel RSS returned HTTP ${rssRes.status}`,
    };
  }

  const xml = await rssRes.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 20);
  const posts: UpsertSocialPostInput[] = [];

  for (const match of entries) {
    const block = match[1];
    const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() ?? "";
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) continue;

    const title = decodeXmlEntities(
      block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? "",
    );
    const desc = decodeXmlEntities(
      block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]?.trim() ?? "",
    );
    const author = decodeXmlEntities(
      block.match(/<author>[\s\S]*?<name>([^<]+)<\/name>/)?.[1]?.trim() ??
        account.profileName,
    );
    const publishedAt = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? "";
    const linkHref =
      sanitizeExternalHttpsUrl(
        block.match(/<link[^>]+rel=["']alternate["'][^>]+href=["']([^"']+)["']/)?.[1],
      ) || `https://www.youtube.com/watch?v=${videoId}`;

    const isShort = /\/shorts\//i.test(linkHref) || /#shorts\b/i.test(`${title} ${desc}`);
    const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    posts.push({
      platform: "youtube",
      externalPostId: videoId,
      authorName: author,
      caption: desc ? `${title}\n\n${desc}` : title,
      mediaType: isShort ? "short" : "video",
      mediaUrls: [thumb],
      thumbnailUrl: thumb,
      originalPostUrl: linkHref,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      publishedAt: publishedAt || new Date().toISOString(),
      sourceKind: "api_sync",
    });
  }

  return {
    posts,
    reconcileMissing: true,
    connectionStatus: "public_rss",
    syncMode: "public_rss",
    channelId,
    errorMessage: "",
  };
}

async function syncFacebook(account: SocialAccountRecord): Promise<{
  posts: UpsertSocialPostInput[];
  reconcileMissing: boolean;
  connectionStatus: SocialConnectionStatus;
  syncMode: string;
  errorMessage: string;
}> {
  const token = process.env.META_PAGE_ACCESS_TOKEN?.trim();
  const pageTarget = process.env.META_FB_PAGE_ID?.trim() || "malamahanadu.org";

  if (!token) {
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: "needs_credentials",
      syncMode: "meta_graph_api_or_embed",
      errorMessage:
        "META_PAGE_ACCESS_TOKEN not configured; official Page posts require Meta Graph API credentials or manual post URLs.",
    };
  }

  const fields =
    "id,message,created_time,permalink_url,full_picture,attachments{media_type,media,url,subattachments}";
  const apiUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(pageTarget)}/posts?fields=${encodeURIComponent(fields)}&limit=25&access_token=${encodeURIComponent(token)}`;
  const res = await fetch(apiUrl, {
    signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!res.ok) {
    let errMsg = `Meta Graph API returned HTTP ${res.status}`;
    let status: SocialConnectionStatus = "error";
    try {
      const errBody = (await res.json()) as { error?: { code?: number; message?: string } };
      const code = errBody?.error?.code;
      if (code === 190 || res.status === 401) {
        status = "needs_credentials";
        errMsg = "Meta Graph API token expired or lacks Page permissions.";
      } else if (code === 4 || code === 17 || code === 32 || res.status === 429) {
        status = "rate_limited";
        errMsg = "Meta Graph API rate limit reached temporarily.";
      } else if (errBody?.error?.message) {
        errMsg = sanitizePlainText(errBody.error.message, 250);
      }
    } catch {
      // keep HTTP summary
    }
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: status,
      syncMode: "meta_graph_api",
      errorMessage: errMsg,
    };
  }

  const data = (await res.json()) as {
    data?: Array<{
      id?: string;
      message?: string;
      created_time?: string;
      permalink_url?: string;
      full_picture?: string;
      attachments?: {
        data?: Array<{
          media_type?: string;
          media?: { image?: { src?: string }; source?: string };
          subattachments?: {
            data?: Array<{ media?: { image?: { src?: string } } }>;
          };
        }>;
      };
    }>;
  };

  const posts: UpsertSocialPostInput[] = [];
  for (const item of data.data ?? []) {
    if (!item.id) continue;
    const permalink =
      sanitizeExternalHttpsUrl(item.permalink_url) ||
      `https://www.facebook.com/${encodeURIComponent(item.id)}`;
    const primaryAttachment = item.attachments?.data?.[0];
    const subImages = (primaryAttachment?.subattachments?.data ?? [])
      .map((s) => sanitizeExternalHttpsUrl(s.media?.image?.src))
      .filter(Boolean);
    const fullPic = sanitizeExternalHttpsUrl(item.full_picture);
    const mediaUrls =
      subImages.length > 0 ? subImages : fullPic ? [fullPic] : [];

    let mediaType: SocialMediaType = "text";
    if (primaryAttachment?.media_type === "video") {
      mediaType = "video";
    } else if (subImages.length > 1) {
      mediaType = "carousel";
    } else if (mediaUrls.length > 0) {
      mediaType = "image";
    }

    const embedUrl =
      mediaType === "video"
        ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(permalink)}&show_text=false`
        : `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(permalink)}&show_text=true`;

    posts.push({
      platform: "facebook",
      externalPostId: item.id,
      authorName: account.profileName,
      caption: sanitizePlainText(item.message, 4000),
      mediaType,
      mediaUrls,
      thumbnailUrl: fullPic || mediaUrls[0] || "",
      originalPostUrl: permalink,
      embedUrl,
      publishedAt: item.created_time || new Date().toISOString(),
      sourceKind: "api_sync",
    });
  }

  return {
    posts,
    reconcileMissing: true,
    connectionStatus: "connected",
    syncMode: "meta_graph_api",
    errorMessage: "",
  };
}

async function syncInstagram(account: SocialAccountRecord): Promise<{
  posts: UpsertSocialPostInput[];
  reconcileMissing: boolean;
  connectionStatus: SocialConnectionStatus;
  syncMode: string;
  errorMessage: string;
}> {
  const token =
    process.env.IG_ACCESS_TOKEN?.trim() ||
    process.env.META_PAGE_ACCESS_TOKEN?.trim();
  const igUserId = process.env.IG_USER_ID?.trim();

  if (!token || !igUserId) {
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: "needs_credentials",
      syncMode: "meta_ig_graph_or_embed",
      errorMessage:
        "IG_USER_ID and META_PAGE_ACCESS_TOKEN / IG_ACCESS_TOKEN not configured; official Instagram sync requires a connected Business/Creator account or manual post URLs.",
    };
  }

  const fields =
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}";
  const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media?fields=${encodeURIComponent(fields)}&limit=25&access_token=${encodeURIComponent(token)}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!res.ok) {
    let status: SocialConnectionStatus = "error";
    let errMsg = `Instagram Graph API returned HTTP ${res.status}`;
    if (res.status === 401) {
      status = "needs_credentials";
      errMsg = "Instagram API token expired or missing permissions.";
    } else if (res.status === 429) {
      status = "rate_limited";
      errMsg = "Instagram API rate limit reached.";
    }
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: status,
      syncMode: "instagram_graph_api",
      errorMessage: errMsg,
    };
  }

  const data = (await res.json()) as {
    data?: Array<{
      id?: string;
      caption?: string;
      media_type?: string;
      media_url?: string;
      thumbnail_url?: string;
      permalink?: string;
      timestamp?: string;
      children?: {
        data?: Array<{
          media_type?: string;
          media_url?: string;
          thumbnail_url?: string;
        }>;
      };
    }>;
  };

  const posts: UpsertSocialPostInput[] = [];
  for (const item of data.data ?? []) {
    if (!item.id) continue;
    const permalink = sanitizeExternalHttpsUrl(item.permalink);
    if (!permalink) continue;

    const childUrls = (item.children?.data ?? [])
      .map((c) => sanitizeExternalHttpsUrl(c.media_url || c.thumbnail_url))
      .filter(Boolean);
    const directMedia = sanitizeExternalHttpsUrl(item.media_url);
    const thumb =
      sanitizeExternalHttpsUrl(item.thumbnail_url) || directMedia || childUrls[0] || "";

    let mediaType: SocialMediaType = "image";
    if (item.media_type === "CAROUSEL_ALBUM" || childUrls.length > 1) {
      mediaType = "carousel";
    } else if (item.media_type === "VIDEO" || /\/reel\//i.test(permalink)) {
      mediaType = /\/reel\//i.test(permalink) ? "reel" : "video";
    }

    const mediaUrls =
      childUrls.length > 0 ? childUrls : directMedia ? [directMedia] : thumb ? [thumb] : [];
    const cleanPermalink = permalink.split("?")[0].replace(/\/+$/, "");

    posts.push({
      platform: "instagram",
      externalPostId: item.id,
      authorName: account.profileName,
      caption: sanitizePlainText(item.caption, 4000),
      mediaType,
      mediaUrls,
      thumbnailUrl: thumb,
      originalPostUrl: permalink,
      embedUrl: `${cleanPermalink}/embed`,
      publishedAt: item.timestamp || new Date().toISOString(),
      sourceKind: "api_sync",
    });
  }

  return {
    posts,
    reconcileMissing: true,
    connectionStatus: "connected",
    syncMode: "instagram_graph_api",
    errorMessage: "",
  };
}

async function syncX(account: SocialAccountRecord): Promise<{
  posts: UpsertSocialPostInput[];
  reconcileMissing: boolean;
  connectionStatus: SocialConnectionStatus;
  syncMode: string;
  errorMessage: string;
}> {
  const bearer = process.env.X_BEARER_TOKEN?.trim();
  const screenName = account.handle.replace(/^@/, "") || "malamahanadu5";

  // 1. Optional Official X API v2 if user has explicitly provided X_BEARER_TOKEN
  if (bearer) {
    try {
      const userRes = await fetch(
        `https://api.x.com/2/users/by/username/${encodeURIComponent(screenName)}`,
        {
          headers: { Authorization: `Bearer ${bearer}` },
          signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS),
          cache: "no-store",
        },
      );
      if (userRes.status === 429) {
        return {
          posts: [],
          reconcileMissing: false,
          connectionStatus: "rate_limited",
          syncMode: "x_api_v2",
          errorMessage: "X API v2 rate limit active; existing posts preserved.",
        };
      }
      if (userRes.ok) {
        const userJson = (await userRes.json()) as { data?: { id?: string } };
        const userId = userJson.data?.id;
        if (userId) {
          const tweetsRes = await fetch(
            `https://api.x.com/2/users/${encodeURIComponent(userId)}/tweets?max_results=20&tweet.fields=created_at,attachments&expansions=attachments.media_keys&media.fields=type,url,preview_image_url`,
            {
              headers: { Authorization: `Bearer ${bearer}` },
              signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS),
              cache: "no-store",
            },
          );
          if (tweetsRes.ok) {
            const tweetsJson = (await tweetsRes.json()) as {
              data?: Array<{
                id: string;
                text: string;
                created_at?: string;
                attachments?: { media_keys?: string[] };
              }>;
              includes?: {
                media?: Array<{
                  media_key: string;
                  type: string;
                  url?: string;
                  preview_image_url?: string;
                }>;
              };
            };
            const mediaByKey = new Map(
              (tweetsJson.includes?.media ?? []).map((m) => [m.media_key, m]),
            );
            const posts: UpsertSocialPostInput[] = (tweetsJson.data ?? []).map((tw) => {
              const attached = (tw.attachments?.media_keys ?? [])
                .map((k) => mediaByKey.get(k))
                .filter((m): m is NonNullable<typeof m> => Boolean(m));
              const hasVideo = attached.some((m) => m.type === "video" || m.type === "animated_gif");
              const urls = attached
                .map((m) => sanitizeExternalHttpsUrl(m.url || m.preview_image_url))
                .filter(Boolean);
              const postUrl = `https://x.com/${screenName}/status/${tw.id}`;
              return {
                platform: "twitter",
                externalPostId: tw.id,
                authorName: account.profileName,
                caption: sanitizePlainText(tw.text, 2000),
                mediaType: hasVideo ? "video" : urls.length > 1 ? "carousel" : urls.length === 1 ? "image" : "text",
                mediaUrls: urls,
                thumbnailUrl: urls[0] || "",
                originalPostUrl: postUrl,
                embedUrl: `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(tw.id)}`,
                publishedAt: tw.created_at || new Date().toISOString(),
                sourceKind: "api_sync",
              };
            });
            return {
              posts,
              reconcileMissing: true,
              connectionStatus: "connected",
              syncMode: "x_api_v2",
              errorMessage: "",
            };
          }
        }
      }
    } catch {
      // Fall back safely to free official X syndication
    }
  }

  // 2. Free Official X Syndication Timeline Endpoint (zero cost)
  try {
    const synRes = await fetch(
      `https://syndication.twitter.com/srv/timeline-profile/screen-name/${encodeURIComponent(screenName)}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
        },
        signal: AbortSignal.timeout(PLATFORM_TIMEOUT_MS),
        cache: "no-store",
      },
    );

    if (synRes.status === 429) {
      return {
        posts: [],
        reconcileMissing: false,
        connectionStatus: "rate_limited",
        syncMode: "x_syndication_or_embed",
        errorMessage:
          "Free X syndication endpoint temporarily rate-limited (429); existing posts and manual embeds are preserved.",
      };
    }

    if (!synRes.ok) {
      return {
        posts: [],
        reconcileMissing: false,
        connectionStatus: "embed_only",
        syncMode: "x_syndication_or_embed",
        errorMessage: `X timeline returned HTTP ${synRes.status}; individual post URL embeds remain supported.`,
      };
    }

    const html = await synRes.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match?.[1]) {
      return {
        posts: [],
        reconcileMissing: false,
        connectionStatus: "embed_only",
        syncMode: "x_syndication_or_embed",
        errorMessage: "",
      };
    }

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
                    media?: Array<{ type?: string; media_url_https?: string }>;
                  };
                };
              };
            }>;
          };
        };
      };
    };

    const entries = parsed?.props?.pageProps?.timeline?.entries ?? [];
    const posts: UpsertSocialPostInput[] = [];
    for (const entry of entries) {
      const tweet = entry?.content?.tweet;
      const id = tweet?.id_str?.trim() ?? "";
      const body = sanitizePlainText(tweet?.full_text || tweet?.text, 2000);
      if (!/^\d{5,30}$/.test(id) || !body) continue;

      const mediaArr = tweet?.entities?.media ?? [];
      const mediaUrls = mediaArr
        .map((m) => sanitizeExternalHttpsUrl(m.media_url_https))
        .filter(Boolean);
      const hasVideo = mediaArr.some((m) => m.type === "video");
      const postUrl = `https://x.com/${screenName}/status/${id}`;

      posts.push({
        platform: "twitter",
        externalPostId: id,
        authorName: account.profileName,
        caption: body,
        mediaType: hasVideo ? "video" : mediaUrls.length > 1 ? "carousel" : mediaUrls.length === 1 ? "image" : "text",
        mediaUrls,
        thumbnailUrl: mediaUrls[0] || "",
        originalPostUrl: postUrl,
        embedUrl: `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(id)}`,
        publishedAt: tweet?.created_at
          ? new Date(tweet.created_at).toISOString()
          : new Date().toISOString(),
        sourceKind: "api_sync",
      });
    }

    return {
      posts,
      reconcileMissing: true,
      connectionStatus: "connected",
      syncMode: "x_syndication",
      errorMessage: "",
    };
  } catch (err) {
    return {
      posts: [],
      reconcileMissing: false,
      connectionStatus: "embed_only",
      syncMode: "x_syndication_or_embed",
      errorMessage: err instanceof Error ? err.message.slice(0, 200) : "X fetch error",
    };
  }
}

async function syncSinglePlatform(
  account: SocialAccountRecord,
  triggerType: "auto" | "manual" | "cron",
): Promise<PlatformSyncOutcome> {
  const startedAt = Date.now();
  const nowIso = new Date().toISOString();

  if (!account.enabled) {
    return {
      platform: account.platform,
      status: "skipped",
      connectionStatus: "disabled",
      fetchedCount: 0,
      upsertedCount: 0,
      removedCount: 0,
      errorMessage: "Platform disabled by administrator.",
    };
  }

  try {
    let posts: UpsertSocialPostInput[] = [];
    let reconcileMissing = false;
    let connectionStatus: SocialConnectionStatus = account.connectionStatus;
    let syncMode = account.syncMode;
    let channelId = account.channelId;
    let errorMessage = "";

    if (account.platform === "youtube") {
      const res = await syncYouTube(account);
      posts = res.posts;
      reconcileMissing = res.reconcileMissing;
      connectionStatus = res.connectionStatus;
      syncMode = res.syncMode;
      channelId = res.channelId;
      errorMessage = res.errorMessage;
    } else if (account.platform === "facebook") {
      const res = await syncFacebook(account);
      posts = res.posts;
      reconcileMissing = res.reconcileMissing;
      connectionStatus = res.connectionStatus;
      syncMode = res.syncMode;
      errorMessage = res.errorMessage;
    } else if (account.platform === "instagram") {
      const res = await syncInstagram(account);
      posts = res.posts;
      reconcileMissing = res.reconcileMissing;
      connectionStatus = res.connectionStatus;
      syncMode = res.syncMode;
      errorMessage = res.errorMessage;
    } else {
      const res = await syncX(account);
      posts = res.posts;
      reconcileMissing = res.reconcileMissing;
      connectionStatus = res.connectionStatus;
      syncMode = res.syncMode;
      errorMessage = res.errorMessage;
    }

    const { upserted, removed } = await upsertSyncedSocialPosts(
      account.platform,
      posts,
      reconcileMissing,
    );
    const activeCount = await countActiveSocialPostsByPlatform(account.platform);

    const isSuccess =
      connectionStatus === "connected" || connectionStatus === "public_rss";
    await updateSocialAccountSyncState(account.platform, {
      connectionStatus,
      syncMode,
      channelId,
      lastSyncAt: nowIso,
      lastSuccessAt: isSuccess ? nowIso : "",
      lastError: errorMessage,
      postCount: activeCount,
    });

    const logStatus: PlatformSyncOutcome["status"] = isSuccess
      ? "success"
      : errorMessage
        ? "partial"
        : "success";

    await appendSocialSyncLog({
      platform: account.platform,
      triggerType,
      status: logStatus,
      fetchedCount: posts.length,
      upsertedCount: upserted,
      removedCount: removed,
      errorMessage,
      durationMs: Date.now() - startedAt,
    });

    return {
      platform: account.platform,
      status: logStatus,
      connectionStatus,
      fetchedCount: posts.length,
      upsertedCount: upserted,
      removedCount: removed,
      errorMessage,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message.slice(0, 240) : "Unexpected sync failure";
    const activeCount = await countActiveSocialPostsByPlatform(account.platform).catch(
      () => account.postCount,
    );
    await updateSocialAccountSyncState(account.platform, {
      connectionStatus: "error",
      lastSyncAt: nowIso,
      lastError: msg,
      postCount: activeCount,
    });
    await appendSocialSyncLog({
      platform: account.platform,
      triggerType,
      status: "error",
      fetchedCount: 0,
      upsertedCount: 0,
      removedCount: 0,
      errorMessage: msg,
      durationMs: Date.now() - startedAt,
    });

    return {
      platform: account.platform,
      status: "error",
      connectionStatus: "error",
      fetchedCount: 0,
      upsertedCount: 0,
      removedCount: 0,
      errorMessage: msg,
    };
  }
}

export async function syncSocialMediaPlatforms(options: {
  trigger: "auto" | "manual" | "cron";
  platform?: SocialPlatform;
  force?: boolean;
}): Promise<{ ran: boolean; outcomes: PlatformSyncOutcome[] }> {
  const now = Date.now();
  if (
    options.trigger === "auto" &&
    !options.force &&
    !options.platform &&
    globalThis.__mmSocialLastAutoCheckAt &&
    now - globalThis.__mmSocialLastAutoCheckAt < AUTO_SYNC_INTERVAL_MS
  ) {
    return { ran: false, outcomes: [] };
  }

  let accounts = await listSocialAccounts();
  if (accounts.length === 0) {
    await getDb();
    accounts = await listSocialAccounts();
  }
  const targetAccounts = options.platform
    ? accounts.filter((a) => a.platform === options.platform)
    : accounts;

  if (options.trigger === "auto" && !options.force) {
    const anyDue = targetAccounts.some((acc) => {
      if (!acc.enabled) return false;
      if (!acc.lastSyncAt) return true;
      const lastMs = Date.parse(acc.lastSyncAt);
      return Number.isNaN(lastMs) || now - lastMs >= AUTO_SYNC_INTERVAL_MS;
    });
    if (!anyDue) {
      if (!options.platform) {
        globalThis.__mmSocialLastAutoCheckAt = now;
      }
      return { ran: false, outcomes: [] };
    }

    if (globalThis.__mmSocialAutoSyncInFlight) {
      const outcomes = await globalThis.__mmSocialAutoSyncInFlight;
      return { ran: true, outcomes };
    }
  }

  const runPromise = Promise.allSettled(
    targetAccounts.map((acc) => syncSinglePlatform(acc, options.trigger)),
  ).then((results) =>
    results.map((r, idx) =>
      r.status === "fulfilled"
        ? r.value
        : {
            platform: targetAccounts[idx].platform,
            status: "error" as const,
            connectionStatus: "error" as const,
            fetchedCount: 0,
            upsertedCount: 0,
            removedCount: 0,
            errorMessage: "Platform sync rejected unexpectedly",
          },
    ),
  );

  if (options.trigger === "auto") {
    globalThis.__mmSocialAutoSyncInFlight = runPromise;
  }

  try {
    const outcomes = await runPromise;
    if (!options.platform) {
      globalThis.__mmSocialLastAutoCheckAt = Date.now();
    }
    return { ran: true, outcomes };
  } finally {
    if (options.trigger === "auto") {
      globalThis.__mmSocialAutoSyncInFlight = undefined;
    }
  }
}
