import { jsonError, jsonOk, parseJsonBody, requireAdmin } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { logSecurityEvent } from "@/lib/server/security-log";
import { buildManualSocialPostInput } from "@/lib/server/social-manual";
import {
  countActiveSocialPostsByPlatform,
  isValidSocialPlatform,
  listAdminSocialPosts,
  listSocialAccounts,
  listSocialSyncLogs,
  setSocialAccountEnabled,
  updateSocialAccountSyncState,
  upsertSyncedSocialPosts,
} from "@/lib/server/social-repository";
import { syncSocialMediaPlatforms } from "@/lib/server/social-sync";
import type { SocialMediaType, SocialPlatform } from "@/types/malamahanadu";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;

  const { searchParams } = new URL(request.url);
  const rawPlatform = (searchParams.get("platform") || "all").trim().toLowerCase();
  const platform: SocialPlatform | "all" =
    rawPlatform === "all"
      ? "all"
      : isValidSocialPlatform(rawPlatform)
        ? rawPlatform
        : "all";

  const [accounts, posts, logs] = await Promise.all([
    listSocialAccounts(),
    listAdminSocialPosts(platform),
    listSocialSyncLogs(25),
  ]);

  return jsonOk({ accounts, posts, logs }, 200, { privateNoStore: true });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;

  const limit = await consumeRateLimit(
    request,
    {
      name: "admin-social-action",
      maxAttempts: 30,
      windowMs: 60 * 1000,
      blockDurationMs: 2 * 60 * 1000,
    },
    auth.username,
  );
  if (!limit.allowed) {
    return jsonError("Too many social media management actions. Please wait briefly.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const parsed = await parseJsonBody<Record<string, unknown>>(request, 64 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);

  const action = typeof parsed.data.action === "string" ? parsed.data.action.trim() : "";

  if (action === "sync_now") {
    const rawPlatform =
      typeof parsed.data.platform === "string"
        ? parsed.data.platform.trim().toLowerCase()
        : "";
    if (rawPlatform && rawPlatform !== "all" && !isValidSocialPlatform(rawPlatform)) {
      return jsonError("Invalid social media platform.", 400);
    }
    const platform =
      rawPlatform && isValidSocialPlatform(rawPlatform) ? rawPlatform : undefined;

    const result = await syncSocialMediaPlatforms({
      trigger: "manual",
      platform,
      force: true,
    });
    const [accounts, posts, logs] = await Promise.all([
      listSocialAccounts(),
      listAdminSocialPosts("all"),
      listSocialSyncLogs(25),
    ]);

    await logSecurityEvent({
      eventType: "ADMIN_ACTION",
      severity: "info",
      route: "/api/admin/social-media",
      request,
      detail: `Admin ${auth.username} triggered manual social sync (${platform ?? "all"})`,
    });

    return jsonOk(
      { ok: true, outcomes: result.outcomes, accounts, posts, logs },
      200,
      { privateNoStore: true },
    );
  }

  if (action === "toggle_platform") {
    const rawPlatform =
      typeof parsed.data.platform === "string"
        ? parsed.data.platform.trim().toLowerCase()
        : "";
    if (!isValidSocialPlatform(rawPlatform)) {
      return jsonError("Invalid social media platform.", 400);
    }
    const enabled = Boolean(parsed.data.enabled);
    const updated = await setSocialAccountEnabled(rawPlatform, enabled);
    if (!updated) return jsonError("Social account not found.", 404);

    if (enabled) {
      await syncSocialMediaPlatforms({
        trigger: "manual",
        platform: rawPlatform,
        force: true,
      }).catch(() => undefined);
    }

    const [accounts, posts, logs] = await Promise.all([
      listSocialAccounts(),
      listAdminSocialPosts("all"),
      listSocialSyncLogs(25),
    ]);
    return jsonOk({ ok: true, accounts, posts, logs }, 200, { privateNoStore: true });
  }

  if (action === "add_manual_post") {
    const url = typeof parsed.data.url === "string" ? parsed.data.url.trim() : "";
    if (!url) return jsonError("Post URL is required.", 400);

    const caption = typeof parsed.data.caption === "string" ? parsed.data.caption : "";
    const thumbnailUrl =
      typeof parsed.data.thumbnailUrl === "string" ? parsed.data.thumbnailUrl : "";
    const publishedAt =
      typeof parsed.data.publishedAt === "string" ? parsed.data.publishedAt : "";
    const mediaTypeRaw =
      typeof parsed.data.mediaType === "string" ? parsed.data.mediaType.trim() : "";
    const validMediaTypes: SocialMediaType[] = [
      "image",
      "carousel",
      "video",
      "reel",
      "short",
      "text",
    ];
    const mediaType = validMediaTypes.includes(mediaTypeRaw as SocialMediaType)
      ? (mediaTypeRaw as SocialMediaType)
      : undefined;

    const mediaUrls = Array.isArray(parsed.data.mediaUrls)
      ? parsed.data.mediaUrls.filter((x): x is string => typeof x === "string")
      : [];

    const built = await buildManualSocialPostInput({
      url,
      caption,
      mediaType,
      thumbnailUrl,
      mediaUrls,
      publishedAt,
      isFeatured: Boolean(parsed.data.isFeatured),
      isPinned: Boolean(parsed.data.isPinned),
    });

    if (!built.ok) {
      return jsonError(built.error, 400);
    }

    await upsertSyncedSocialPosts(built.post.platform, [built.post], false);
    const activeCount = await countActiveSocialPostsByPlatform(built.post.platform);
    await updateSocialAccountSyncState(built.post.platform, {
      connectionStatus: "connected",
      lastSyncAt: new Date().toISOString(),
      lastSuccessAt: new Date().toISOString(),
      lastError: "",
      postCount: activeCount,
    });

    await logSecurityEvent({
      eventType: "ADMIN_ACTION",
      severity: "info",
      route: "/api/admin/social-media",
      request,
      detail: `Admin ${auth.username} added manual ${built.post.platform} post ${built.post.externalPostId}`,
    });

    const [accounts, posts, logs] = await Promise.all([
      listSocialAccounts(),
      listAdminSocialPosts("all"),
      listSocialSyncLogs(25),
    ]);
    return jsonOk({ ok: true, accounts, posts, logs }, 201, { privateNoStore: true });
  }

  return jsonError("Unsupported social media action.", 400);
}
