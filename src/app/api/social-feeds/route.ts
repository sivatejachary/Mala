import { NextResponse } from "next/server";
import { listPublicSocialPosts } from "@/lib/server/social-repository";
import { syncSocialMediaPlatforms } from "@/lib/server/social-sync";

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

export async function GET() {
  await syncSocialMediaPlatforms({ trigger: "auto" }).catch(() => undefined);

  const [fb, x, ig, yt] = await Promise.all([
    listPublicSocialPosts({ platform: "facebook", limit: 4 }),
    listPublicSocialPosts({ platform: "twitter", limit: 4 }),
    listPublicSocialPosts({ platform: "instagram", limit: 4 }),
    listPublicSocialPosts({ platform: "youtube", limit: 4 }),
  ]);

  const toFeedItem = (p: (typeof fb.posts)[number]): LiveSocialPostItem => ({
    id: p.id,
    title: p.caption || p.authorName,
    publishedAt: p.publishedAt ? p.publishedAt.slice(0, 10) : "",
    url: p.originalPostUrl,
    ...(p.thumbnailUrl ? { thumbnail: p.thumbnailUrl } : {}),
  });

  const payload: SocialFeedsResponse = {
    channels: {
      facebook: {
        url: "https://www.facebook.com/malamahanadu.org",
        handle: "@malamahanadu.org",
        items: fb.posts.map(toFeedItem),
      },
      twitter: {
        url: "https://x.com/malamahanadu5",
        handle: "@malamahanadu5",
        items: x.posts.map(toFeedItem),
      },
      instagram: {
        url: "https://www.instagram.com/malamahanadu_org/",
        handle: "@malamahanadu_org",
        items: ig.posts.map(toFeedItem),
      },
      youtube: {
        url: "https://www.youtube.com/@Malamahanadu-l5d",
        handle: "@Malamahanadu-l5d",
        items: yt.posts.map(toFeedItem),
      },
    },
    fetchedAt: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
