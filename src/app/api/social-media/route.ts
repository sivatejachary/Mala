import { NextResponse } from "next/server";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { jsonError } from "@/lib/server/http";
import {
  isValidSocialPlatform,
  listPublicSocialPosts,
  listSocialAccounts,
} from "@/lib/server/social-repository";
import { syncSocialMediaPlatforms } from "@/lib/server/social-sync";
import type { SocialPlatform } from "@/types/malamahanadu";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const limitDecision = await consumeRateLimit(request, {
    name: "social-media-public",
    maxAttempts: 60,
    windowMs: 60 * 1000,
    blockDurationMs: 2 * 60 * 1000,
  });
  if (!limitDecision.allowed) {
    return jsonError("Too many requests. Please slow down briefly.", 429, {
      "Retry-After": String(limitDecision.retryAfterSec),
    });
  }

  const { searchParams } = new URL(request.url);
  const rawPlatform = (searchParams.get("platform") || "all").trim().toLowerCase();
  const platform: SocialPlatform | "all" =
    rawPlatform === "all"
      ? "all"
      : isValidSocialPlatform(rawPlatform)
        ? rawPlatform
        : "all";

  const rawMedia = (searchParams.get("media") || "all").trim().toLowerCase();
  const mediaGroup =
    rawMedia === "photo" || rawMedia === "video" || rawMedia === "text"
      ? rawMedia
      : "all";

  const search = (searchParams.get("q") || "").trim().slice(0, 100);
  const featuredOnly = searchParams.get("featured") === "true";
  const parsedLimit = Number.parseInt(searchParams.get("limit") || "12", 10);
  const parsedOffset = Number.parseInt(searchParams.get("offset") || "0", 10);
  const limit = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(parsedLimit, 1), 60)
    : 12;
  const offset = Number.isFinite(parsedOffset) ? Math.max(parsedOffset, 0) : 0;

  // Automatic 15-minute cooldown background sync; preserves existing DB records on failures.
  await syncSocialMediaPlatforms({ trigger: "auto" }).catch(() => undefined);

  const [accounts, feed] = await Promise.all([
    listSocialAccounts(),
    listPublicSocialPosts({
      platform,
      mediaGroup,
      search,
      featuredOnly,
      limit,
      offset,
    }),
  ]);

  const safeAccounts = accounts.map((acc) => ({
    platform: acc.platform,
    profileName: acc.profileName,
    handle: acc.handle,
    profileUrl: acc.profileUrl,
    enabled: acc.enabled,
    connectionStatus: acc.connectionStatus,
    lastSyncAt: acc.lastSyncAt,
    lastSuccessAt: acc.lastSuccessAt,
    postCount: acc.postCount,
  }));

  return NextResponse.json(
    {
      accounts: safeAccounts,
      posts: feed.posts,
      total: feed.total,
      hasMore: offset + feed.posts.length < feed.total,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    },
  );
}
