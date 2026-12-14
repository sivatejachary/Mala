import type {
  SocialAccountRecord,
  SocialConnectionStatus,
  SocialMediaType,
  SocialPlatform,
  SocialPostRecord,
  SocialSyncLogRecord,
} from "@/types/malamahanadu";
import { getDb, queryFast, withTransaction } from "@/lib/server/db";

interface SocialAccountRow {
  platform: string;
  profile_name: string;
  handle: string;
  profile_url: string;
  channel_id: string;
  enabled: boolean;
  connection_status: string;
  sync_mode: string;
  last_sync_at: string;
  last_success_at: string;
  last_error: string;
  post_count: number;
  updated_at: string;
}

interface SocialPostRow {
  id: string;
  platform: string;
  external_post_id: string;
  author_name: string;
  caption: string;
  media_type: string;
  media_urls_json: string;
  thumbnail_url: string;
  original_post_url: string;
  embed_url: string;
  published_at: string;
  synced_at: string;
  is_visible: boolean;
  is_featured: boolean;
  is_pinned: boolean;
  source_kind: string;
  deleted_upstream: boolean;
  created_at: string;
  updated_at: string;
}

interface SocialSyncLogRow {
  id: string;
  platform: string;
  trigger_type: string;
  status: string;
  fetched_count: number;
  upserted_count: number;
  removed_count: number;
  error_message: string;
  duration_ms: number;
  created_at: string;
}

export function isValidSocialPlatform(value: string): value is SocialPlatform {
  return (
    value === "instagram" ||
    value === "facebook" ||
    value === "youtube" ||
    value === "twitter"
  );
}

export function sanitizeExternalHttpsUrl(raw: string | undefined): string {
  if (!raw) return "";
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:") return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

export function sanitizePlainText(raw: string | undefined, maxLen = 4000): string {
  if (!raw) return "";
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
    .slice(0, maxLen);
}

function isPlatformApiConfigured(platform: SocialPlatform): boolean {
  if (platform === "youtube") {
    return Boolean(process.env.YOUTUBE_API_KEY?.trim());
  }
  if (platform === "facebook") {
    return Boolean(process.env.META_PAGE_ACCESS_TOKEN?.trim());
  }
  if (platform === "instagram") {
    const token =
      process.env.IG_ACCESS_TOKEN?.trim() ||
      process.env.META_PAGE_ACCESS_TOKEN?.trim();
    return Boolean(token && process.env.IG_USER_ID?.trim());
  }
  return Boolean(process.env.X_BEARER_TOKEN?.trim());
}

function mapAccountRow(row: SocialAccountRow): SocialAccountRecord {
  const platform = isValidSocialPlatform(row.platform) ? row.platform : "facebook";
  return {
    platform,
    profileName: row.profile_name,
    handle: row.handle,
    profileUrl: row.profile_url,
    channelId: row.channel_id,
    enabled: Boolean(row.enabled),
    connectionStatus: row.connection_status as SocialConnectionStatus,
    syncMode: row.sync_mode,
    lastSyncAt: row.last_sync_at,
    lastSuccessAt: row.last_success_at,
    lastError: row.last_error,
    postCount: Number(row.post_count ?? 0),
    updatedAt: row.updated_at,
    apiConfigured: isPlatformApiConfigured(platform),
  };
}

function parseMediaUrlsJson(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => (typeof item === "string" ? sanitizeExternalHttpsUrl(item) : ""))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function mapPostRow(row: SocialPostRow): SocialPostRecord {
  const platform = isValidSocialPlatform(row.platform) ? row.platform : "facebook";
  return {
    id: row.id,
    platform,
    externalPostId: row.external_post_id,
    authorName: row.author_name,
    caption: row.caption,
    mediaType: (row.media_type as SocialMediaType) || "text",
    mediaUrls: parseMediaUrlsJson(row.media_urls_json),
    thumbnailUrl: row.thumbnail_url,
    originalPostUrl: row.original_post_url,
    embedUrl: row.embed_url,
    publishedAt: row.published_at,
    syncedAt: row.synced_at,
    isVisible: Boolean(row.is_visible),
    isFeatured: Boolean(row.is_featured),
    isPinned: Boolean(row.is_pinned),
    sourceKind: row.source_kind === "manual_url" ? "manual_url" : "api_sync",
    deletedUpstream: Boolean(row.deleted_upstream),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapSyncLogRow(row: SocialSyncLogRow): SocialSyncLogRecord {
  return {
    id: String(row.id),
    platform: row.platform,
    triggerType:
      row.trigger_type === "manual" || row.trigger_type === "cron"
        ? row.trigger_type
        : "auto",
    status:
      row.status === "success" ||
      row.status === "partial" ||
      row.status === "skipped" ||
      row.status === "error"
        ? row.status
        : "error",
    fetchedCount: Number(row.fetched_count ?? 0),
    upsertedCount: Number(row.upserted_count ?? 0),
    removedCount: Number(row.removed_count ?? 0),
    errorMessage: row.error_message,
    durationMs: Number(row.duration_ms ?? 0),
    createdAt: row.created_at,
  };
}

export async function listSocialAccounts(): Promise<SocialAccountRecord[]> {
  const rows = await queryFast<SocialAccountRow>(
    `SELECT * FROM social_accounts
     ORDER BY CASE platform
       WHEN 'instagram' THEN 1
       WHEN 'facebook' THEN 2
       WHEN 'youtube' THEN 3
       WHEN 'twitter' THEN 4
       ELSE 5
     END ASC`,
  );
  return rows.map(mapAccountRow);
}

export async function setSocialAccountEnabled(
  platform: SocialPlatform,
  enabled: boolean,
): Promise<SocialAccountRecord | null> {
  const db = await getDb();
  const now = new Date().toISOString();
  const res = await db.query<SocialAccountRow>(
    `UPDATE social_accounts
     SET enabled = $2,
         connection_status = CASE WHEN $2 = FALSE THEN 'disabled' ELSE connection_status END,
         updated_at = $3
     WHERE platform = $1
     RETURNING *`,
    [platform, enabled, now],
  );
  return res.rows[0] ? mapAccountRow(res.rows[0]) : null;
}

export async function updateSocialAccountSyncState(
  platform: SocialPlatform,
  input: {
    connectionStatus: SocialConnectionStatus;
    syncMode?: string;
    channelId?: string;
    lastSyncAt: string;
    lastSuccessAt?: string;
    lastError: string;
    postCount: number;
  },
): Promise<void> {
  const db = await getDb();
  await db.query(
    `UPDATE social_accounts
     SET connection_status = $2,
         sync_mode = COALESCE(NULLIF($3, ''), sync_mode),
         channel_id = COALESCE(NULLIF($4, ''), channel_id),
         last_sync_at = $5,
         last_success_at = CASE WHEN $6 <> '' THEN $6 ELSE last_success_at END,
         last_error = $7,
         post_count = $8,
         updated_at = $5
     WHERE platform = $1`,
    [
      platform,
      input.connectionStatus,
      input.syncMode ?? "",
      input.channelId ?? "",
      input.lastSyncAt,
      input.lastSuccessAt ?? "",
      input.lastError.slice(0, 400),
      input.postCount,
    ],
  );
}

export interface UpsertSocialPostInput {
  platform: SocialPlatform;
  externalPostId: string;
  authorName: string;
  caption: string;
  mediaType: SocialMediaType;
  mediaUrls: string[];
  thumbnailUrl: string;
  originalPostUrl: string;
  embedUrl: string;
  publishedAt: string;
  sourceKind: "api_sync" | "manual_url";
  isFeatured?: boolean;
  isPinned?: boolean;
}

export async function upsertSyncedSocialPosts(
  platform: SocialPlatform,
  posts: UpsertSocialPostInput[],
  reconcileMissing: boolean,
): Promise<{ upserted: number; removed: number }> {
  const now = new Date().toISOString();
  return withTransaction(async (client) => {
    let upserted = 0;
    const seenExternalIds: string[] = [];

    for (const post of posts) {
      const safeOriginalUrl = sanitizeExternalHttpsUrl(post.originalPostUrl);
      if (!safeOriginalUrl || !post.externalPostId) continue;

      const cleanUrls = post.mediaUrls
        .map((u) => sanitizeExternalHttpsUrl(u))
        .filter(Boolean);
      const safeThumb = sanitizeExternalHttpsUrl(post.thumbnailUrl);
      const safeEmbed = sanitizeExternalHttpsUrl(post.embedUrl);
      const docId = `${platform}:${post.externalPostId}`.slice(0, 180);

      await client.query(
        `INSERT INTO social_posts (
          id, platform, external_post_id, author_name, caption,
          media_type, media_urls_json, thumbnail_url, original_post_url, embed_url,
          published_at, synced_at, is_visible, is_featured, is_pinned,
          source_kind, deleted_upstream, created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5,
          $6, $7, $8, $9, $10,
          $11, $12, TRUE, $13, $14,
          $15, FALSE, $12, $12
        )
        ON CONFLICT (platform, external_post_id) DO UPDATE SET
          author_name = EXCLUDED.author_name,
          caption = CASE WHEN EXCLUDED.caption <> '' THEN EXCLUDED.caption ELSE social_posts.caption END,
          media_type = EXCLUDED.media_type,
          media_urls_json = CASE WHEN EXCLUDED.media_urls_json <> '[]' THEN EXCLUDED.media_urls_json ELSE social_posts.media_urls_json END,
          thumbnail_url = CASE WHEN EXCLUDED.thumbnail_url <> '' THEN EXCLUDED.thumbnail_url ELSE social_posts.thumbnail_url END,
          original_post_url = EXCLUDED.original_post_url,
          embed_url = CASE WHEN EXCLUDED.embed_url <> '' THEN EXCLUDED.embed_url ELSE social_posts.embed_url END,
          published_at = EXCLUDED.published_at,
          synced_at = EXCLUDED.synced_at,
          deleted_upstream = FALSE,
          updated_at = EXCLUDED.updated_at`,
        [
          docId,
          platform,
          post.externalPostId,
          sanitizePlainText(post.authorName, 120) || "Mala Mahanadu",
          sanitizePlainText(post.caption, 4000),
          post.mediaType,
          JSON.stringify(cleanUrls),
          safeThumb,
          safeOriginalUrl,
          safeEmbed,
          post.publishedAt || now,
          now,
          Boolean(post.isFeatured),
          Boolean(post.isPinned),
          post.sourceKind,
        ],
      );
      seenExternalIds.push(post.externalPostId);
      upserted += 1;
    }

    let removed = 0;
    if (reconcileMissing) {
      if (seenExternalIds.length === 0) {
        const res = await client.query(
          `UPDATE social_posts
           SET deleted_upstream = TRUE, updated_at = $2
           WHERE platform = $1 AND source_kind = 'api_sync' AND deleted_upstream = FALSE`,
          [platform, now],
        );
        removed = res.rowCount ?? 0;
      } else {
        const res = await client.query(
          `UPDATE social_posts
           SET deleted_upstream = TRUE, updated_at = $2
           WHERE platform = $1
             AND source_kind = 'api_sync'
             AND deleted_upstream = FALSE
             AND NOT (external_post_id = ANY($3::text[]))`,
          [platform, now, seenExternalIds],
        );
        removed = res.rowCount ?? 0;
      }
    }

    return { upserted, removed };
  });
}

export async function countActiveSocialPostsByPlatform(
  platform: SocialPlatform,
): Promise<number> {
  const rows = await queryFast<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM social_posts
     WHERE platform = $1 AND deleted_upstream = FALSE AND is_visible = TRUE`,
    [platform],
  );
  return Number(rows[0]?.count ?? 0);
}

export async function listPublicSocialPosts(options: {
  platform?: SocialPlatform | "all";
  mediaGroup?: "all" | "photo" | "video" | "text";
  search?: string;
  featuredOnly?: boolean;
  limit?: number;
  offset?: number;
}): Promise<{ posts: SocialPostRecord[]; total: number }> {
  const params: unknown[] = [];
  const where: string[] = [
    "p.deleted_upstream = FALSE",
    "p.is_visible = TRUE",
    "a.enabled = TRUE",
  ];

  if (options.platform && options.platform !== "all") {
    params.push(options.platform);
    where.push(`p.platform = $${params.length}`);
  }

  if (options.mediaGroup === "photo") {
    where.push(`p.media_type IN ('image', 'carousel')`);
  } else if (options.mediaGroup === "video") {
    where.push(`p.media_type IN ('video', 'reel', 'short')`);
  } else if (options.mediaGroup === "text") {
    where.push(`p.media_type = 'text'`);
  }

  if (options.featuredOnly) {
    where.push(`p.is_featured = TRUE`);
  }

  const trimmedSearch = options.search?.trim();
  if (trimmedSearch) {
    params.push(`%${trimmedSearch.slice(0, 100)}%`);
    where.push(`(p.caption ILIKE $${params.length} OR p.author_name ILIKE $${params.length})`);
  }

  const whereSql = where.join(" AND ");
  const limit = Math.min(Math.max(options.limit ?? 12, 1), 60);
  const offset = Math.max(options.offset ?? 0, 0);

  const listParams = [...params, limit, offset];
  const rows = await queryFast<SocialPostRow & { full_count?: string }>(
    `SELECT p.*, COUNT(*) OVER()::text AS full_count
     FROM social_posts p
     JOIN social_accounts a ON a.platform = p.platform
     WHERE ${whereSql}
     ORDER BY p.is_pinned DESC, p.published_at DESC, p.created_at DESC
     LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
    listParams,
  );

  const total =
    rows.length > 0
      ? Number(rows[0].full_count ?? rows.length)
      : offset === 0
        ? 0
        : Number(
            (
              await queryFast<{ count: string }>(
                `SELECT COUNT(*)::text AS count
                 FROM social_posts p
                 JOIN social_accounts a ON a.platform = p.platform
                 WHERE ${whereSql}`,
                params,
              )
            )[0]?.count ?? 0,
          );

  return {
    posts: rows.map(mapPostRow),
    total,
  };
}

export async function listAdminSocialPosts(
  platform?: SocialPlatform | "all",
): Promise<SocialPostRecord[]> {
  const params: unknown[] = [];
  const where = ["deleted_upstream = FALSE"];
  if (platform && platform !== "all") {
    params.push(platform);
    where.push(`platform = $${params.length}`);
  }
  const rows = await queryFast<SocialPostRow>(
    `SELECT * FROM social_posts
     WHERE ${where.join(" AND ")}
     ORDER BY is_pinned DESC, published_at DESC, created_at DESC
     LIMIT 200`,
    params,
  );
  return rows.map(mapPostRow);
}

export async function updateSocialPostById(
  id: string,
  patch: {
    isVisible?: boolean;
    isFeatured?: boolean;
    isPinned?: boolean;
    caption?: string;
  },
): Promise<SocialPostRecord | null> {
  const db = await getDb();
  const sets: string[] = [];
  const params: unknown[] = [id];

  if (typeof patch.isVisible === "boolean") {
    params.push(patch.isVisible);
    sets.push(`is_visible = $${params.length}`);
  }
  if (typeof patch.isFeatured === "boolean") {
    params.push(patch.isFeatured);
    sets.push(`is_featured = $${params.length}`);
  }
  if (typeof patch.isPinned === "boolean") {
    params.push(patch.isPinned);
    sets.push(`is_pinned = $${params.length}`);
  }
  if (typeof patch.caption === "string") {
    params.push(sanitizePlainText(patch.caption, 4000));
    sets.push(`caption = $${params.length}`);
  }

  if (sets.length === 0) return null;

  params.push(new Date().toISOString());
  sets.push(`updated_at = $${params.length}`);

  const res = await db.query<SocialPostRow>(
    `UPDATE social_posts
     SET ${sets.join(", ")}
     WHERE id = $1
     RETURNING *`,
    params,
  );
  const updated = res.rows[0] ? mapPostRow(res.rows[0]) : null;
  if (updated) {
    const count = await countActiveSocialPostsByPlatform(updated.platform);
    await db.query(
      "UPDATE social_accounts SET post_count = $2 WHERE platform = $1",
      [updated.platform, count],
    );
  }
  return updated;
}

export async function deleteSocialPostById(id: string): Promise<boolean> {
  const db = await getDb();
  const existing = await db.query<{ platform: string }>(
    "DELETE FROM social_posts WHERE id = $1 RETURNING platform",
    [id],
  );
  const platform = existing.rows[0]?.platform;
  if (!platform || !isValidSocialPlatform(platform)) return false;

  const count = await countActiveSocialPostsByPlatform(platform);
  await db.query(
    "UPDATE social_accounts SET post_count = $2 WHERE platform = $1",
    [platform, count],
  );
  return true;
}

export async function appendSocialSyncLog(input: {
  platform: string;
  triggerType: "auto" | "manual" | "cron";
  status: "success" | "partial" | "skipped" | "error";
  fetchedCount: number;
  upsertedCount: number;
  removedCount: number;
  errorMessage: string;
  durationMs: number;
}): Promise<void> {
  try {
    const db = await getDb();
    await db.query(
      `INSERT INTO social_sync_logs (
        platform, trigger_type, status, fetched_count, upserted_count,
        removed_count, error_message, duration_ms, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        input.platform,
        input.triggerType,
        input.status,
        input.fetchedCount,
        input.upsertedCount,
        input.removedCount,
        input.errorMessage.slice(0, 400),
        Math.max(0, Math.round(input.durationMs)),
        new Date().toISOString(),
      ],
    );
  } catch {
    // Telemetry logging must not interrupt sync execution
  }
}

export async function listSocialSyncLogs(limit = 20): Promise<SocialSyncLogRecord[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 100);
  const rows = await queryFast<SocialSyncLogRow>(
    `SELECT * FROM social_sync_logs ORDER BY id DESC LIMIT $1`,
    [safeLimit],
  );
  return rows.map(mapSyncLogRow);
}
