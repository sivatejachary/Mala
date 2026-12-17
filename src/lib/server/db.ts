import { Pool, type PoolClient, type QueryResultRow } from "pg";
import {
  AD_BANNERS,
  CORE_ACTIVITIES,
  DIGITAL_MOVEMENT_CHARTER,
  DISTRICT_PRESIDENTS,
  GOOGLE_FORMS,
  GOVERNMENT_SCHEMES,
  HERO_SLIDES,
  IMPORTANT_PERSONS,
  INITIAL_GALLERY_ITEMS,
  INITIAL_POLL,
  KEY_LEADERS,
  KNOWLEDGE_CENTRE_ARTICLES,
  NEWS_ARTICLES,
  REGIONAL_INITIATIVES,
  SEED_COMPLAINTS,
  SEED_DONATIONS,
  SEED_MEMBERS,
  SITE_ASSETS,
  TICKER_HEADLINES,
  VISION_MISSION,
} from "@/lib/malamahanadu-data";
import {
  AD_BANNERS_EN,
  CORE_ACTIVITIES_EN,
  DIGITAL_MOVEMENT_CHARTER_EN,
  DISTRICT_PRESIDENTS_EN,
  GOOGLE_FORMS_EN,
  GOVERNMENT_SCHEMES_EN,
  HERO_SLIDES_EN,
  IMPORTANT_PERSONS_EN,
  KEY_LEADERS_EN,
  KNOWLEDGE_CENTRE_ARTICLES_EN,
  NEWS_ARTICLES_EN,
  REGIONAL_INITIATIVES_EN,
  TICKER_HEADLINES_EN,
  VISION_MISSION_EN,
} from "@/lib/malamahanadu-data-en";

declare global {
  var __mmPgPool: Pool | undefined;
  var __mmPgInitPromise: Promise<void> | undefined;
}

function normalizePostgresConnectionString(rawUrl: string): {
  connectionString: string;
  isLocalHost: boolean;
} {
  let isLocalHost = false;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    isLocalHost = host === "localhost" || host === "127.0.0.1" || host === "::1";
    const sslMode = parsed.searchParams.get("sslmode")?.toLowerCase();
    // Avoid pg v9/libpq deprecation warning by upgrading sslmode=require -> verify-full on remote hosts.
    if (!isLocalHost && sslMode === "require") {
      parsed.searchParams.set("sslmode", "verify-full");
      return { connectionString: parsed.toString(), isLocalHost };
    }
  } catch {
    // Keep original connection string if URL parsing encounters non-standard syntax
  }
  return { connectionString: rawUrl, isLocalHost };
}

export function getDatabaseUrl(): string {
  const url =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.PRISMA_DATABASE_URL?.trim() ||
    "";
  if (!url) {
    throw new Error(
      "DATABASE_URL environment variable is not configured for PostgreSQL.",
    );
  }
  return url;
}

function resolveStagingSchema(): string | null {
  const raw = process.env.PG_STAGING_SCHEMA?.trim();
  if (!raw || !/^[a-zA-Z_][a-zA-Z0-9_]{1,40}$/.test(raw)) {
    return null;
  }
  return raw;
}

function getPoolInstance(): Pool {
  if (!globalThis.__mmPgPool) {
    const { connectionString, isLocalHost } = normalizePostgresConnectionString(
      getDatabaseUrl(),
    );
    const parsedMax = Number.parseInt(process.env.PG_POOL_MAX || "5", 10);
    const max =
      Number.isFinite(parsedMax) && parsedMax >= 1 && parsedMax <= 10
        ? parsedMax
        : 5;
    const stagingSchema = resolveStagingSchema();
    const pool = new Pool({
      connectionString,
      ssl: isLocalHost ? false : { rejectUnauthorized: true },
      max,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
      statement_timeout: 10_000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10_000,
      allowExitOnIdle: true,
      ...(stagingSchema ? { options: `-c search_path=${stagingSchema}` } : {}),
    });
    pool.on("error", () => {
      // Prevent unhandled idle socket reset crashes (e.g. remote TLS TCP keepalive drops)
    });
    globalThis.__mmPgPool = pool;
  }
  return globalThis.__mmPgPool;
}

function isTransientConnectionError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = String((err as { code?: unknown }).code || "");
  const msg = String((err as { message?: unknown }).message || "");
  return (
    code === "ECONNRESET" ||
    code === "ETIMEDOUT" ||
    code === "EPIPE" ||
    code === "57P01" ||
    msg.includes("Connection terminated unexpectedly") ||
    msg.includes("Client has encountered a connection error") ||
    msg.includes("ECONNRESET")
  );
}

async function ensureSchema(client: PoolClient): Promise<void> {
  await client.query(`
    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      member_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      father_husband_name TEXT NOT NULL,
      gender TEXT NOT NULL,
      date_of_birth TEXT NOT NULL,
      caste TEXT NOT NULL,
      blood_group TEXT NOT NULL,
      aadhaar_number TEXT NOT NULL,
      designation TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      state TEXT NOT NULL,
      district TEXT NOT NULL,
      mandal TEXT NOT NULL,
      village TEXT NOT NULL DEFAULT '',
      full_address TEXT NOT NULL DEFAULT '',
      photo_data_url TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_members_member_id ON members(member_id);
    CREATE INDEX IF NOT EXISTS idx_members_member_id_upper ON members(UPPER(member_id));
    CREATE INDEX IF NOT EXISTS idx_members_status ON members(status);
    CREATE INDEX IF NOT EXISTS idx_members_aadhaar_status ON members(aadhaar_number, status);
    CREATE INDEX IF NOT EXISTS idx_members_created_at ON members(created_at DESC);

    CREATE TABLE IF NOT EXISTS donations (
      id TEXT PRIMARY KEY,
      reference_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      phone_number TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      amount BIGINT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_donations_created_at ON donations(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_donations_phone_amount ON donations(phone_number, amount, payment_method);

    CREATE TABLE IF NOT EXISTS complaints (
      id TEXT PRIMARY KEY,
      reference_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      phone_number TEXT NOT NULL,
      address TEXT NOT NULL DEFAULT '',
      complaint_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      detailed_description TEXT NOT NULL,
      attachment_name TEXT,
      attachment_data_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      assigned_unit TEXT NOT NULL DEFAULT '24/7 Monitoring & Support Cell',
      action_note TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_complaints_ref_upper_phone
      ON complaints(UPPER(reference_id), phone_number);
    CREATE INDEX IF NOT EXISTS idx_complaints_created_at
      ON complaints(created_at DESC);

    CREATE TABLE IF NOT EXISTS gallery_items (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      type TEXT NOT NULL,
      src TEXT NOT NULL,
      thumbnail TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT NOT NULL,
      region TEXT NOT NULL DEFAULT 'central',
      updated_at TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_gallery_created_at ON gallery_items(created_at DESC);

    CREATE TABLE IF NOT EXISTS poll_options (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      label_en TEXT NOT NULL DEFAULT '',
      votes INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_poll_options_sort ON poll_options(sort_order ASC);

    CREATE TABLE IF NOT EXISTS site_metrics (
      key TEXT PRIMARY KEY,
      value BIGINT NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sequences (
      name TEXT PRIMARY KEY,
      value BIGINT NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_content (
      locale TEXT NOT NULL,
      section TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (locale, section)
    );

    CREATE TABLE IF NOT EXISTS revoked_tokens (
      jti TEXT PRIMARY KEY,
      expires_at BIGINT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_revoked_tokens_expires ON revoked_tokens(expires_at);

    CREATE TABLE IF NOT EXISTS security_events (
      id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      event_type TEXT NOT NULL,
      severity TEXT NOT NULL,
      route TEXT NOT NULL,
      ip_hash TEXT NOT NULL,
      detail TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rate_limits (
      bucket_key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at BIGINT NOT NULL,
      blocked_until BIGINT NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      session_version INTEGER NOT NULL DEFAULT 1,
      totp_secret TEXT NOT NULL DEFAULT '',
      last_login_at TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_users_username_lower
      ON admin_users(LOWER(username));

    CREATE TABLE IF NOT EXISTS uploaded_files (
      filename TEXT PRIMARY KEY,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      content BYTEA NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS social_accounts (
      platform TEXT PRIMARY KEY,
      profile_name TEXT NOT NULL,
      handle TEXT NOT NULL,
      profile_url TEXT NOT NULL,
      channel_id TEXT NOT NULL DEFAULT '',
      enabled BOOLEAN NOT NULL DEFAULT TRUE,
      connection_status TEXT NOT NULL DEFAULT 'needs_credentials',
      sync_mode TEXT NOT NULL DEFAULT 'official_api',
      last_sync_at TEXT NOT NULL DEFAULT '',
      last_success_at TEXT NOT NULL DEFAULT '',
      last_error TEXT NOT NULL DEFAULT '',
      post_count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS social_posts (
      id TEXT PRIMARY KEY,
      platform TEXT NOT NULL,
      external_post_id TEXT NOT NULL,
      author_name TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      media_type TEXT NOT NULL,
      media_urls_json TEXT NOT NULL DEFAULT '[]',
      thumbnail_url TEXT NOT NULL DEFAULT '',
      original_post_url TEXT NOT NULL,
      embed_url TEXT NOT NULL DEFAULT '',
      published_at TEXT NOT NULL,
      synced_at TEXT NOT NULL,
      is_visible BOOLEAN NOT NULL DEFAULT TRUE,
      is_featured BOOLEAN NOT NULL DEFAULT FALSE,
      is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
      source_kind TEXT NOT NULL DEFAULT 'api_sync',
      deleted_upstream BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (platform, external_post_id)
    );

    CREATE INDEX IF NOT EXISTS idx_social_posts_feed
      ON social_posts(is_visible, deleted_upstream, is_pinned DESC, published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_social_posts_platform_pub
      ON social_posts(platform, published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_social_posts_featured
      ON social_posts(is_featured, published_at DESC);

    CREATE TABLE IF NOT EXISTS social_sync_logs (
      id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      platform TEXT NOT NULL,
      trigger_type TEXT NOT NULL,
      status TEXT NOT NULL,
      fetched_count INTEGER NOT NULL DEFAULT 0,
      upserted_count INTEGER NOT NULL DEFAULT 0,
      removed_count INTEGER NOT NULL DEFAULT 0,
      error_message TEXT NOT NULL DEFAULT '',
      duration_ms INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_social_sync_logs_created_at
      ON social_sync_logs(created_at DESC);
  `);
}

async function getRowCount(
  client: PoolClient,
  table: "members" | "donations" | "complaints" | "poll_options",
): Promise<number> {
  const sqlByTable: Record<
    "members" | "donations" | "complaints" | "poll_options",
    string
  > = {
    members: "SELECT COUNT(*)::text AS count FROM members",
    donations: "SELECT COUNT(*)::text AS count FROM donations",
    complaints: "SELECT COUNT(*)::text AS count FROM complaints",
    poll_options: "SELECT COUNT(*)::text AS count FROM poll_options",
  };
  const res = await client.query<{ count: string }>(sqlByTable[table]);
  return Number(res.rows[0]?.count ?? 0);
}

async function seedDatabase(client: PoolClient): Promise<void> {
  await client.query("BEGIN");
  try {
    // Advisory lock serializes first-boot seed/migration across serverless cold starts
    await client.query("SELECT pg_advisory_xact_lock(23771997)");

    if ((await getRowCount(client, "members")) === 0) {
      for (const m of SEED_MEMBERS) {
        await client.query(
          `INSERT INTO members (
            id, member_id, full_name, father_husband_name, gender, date_of_birth,
            caste, blood_group, aadhaar_number, designation, phone_number,
            email_address, state, district, mandal, village, full_address,
            photo_data_url, status, created_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6,
            $7, $8, $9, $10, $11,
            $12, $13, $14, $15, $16, $17,
            $18, $19, $20
          ) ON CONFLICT (id) DO NOTHING`,
          [
            m.id,
            m.memberId,
            m.fullName,
            m.fatherHusbandName,
            m.gender,
            m.dateOfBirth,
            m.caste,
            m.bloodGroup,
            m.aadhaarNumber,
            m.designation,
            m.phoneNumber,
            m.emailAddress,
            m.state,
            m.district,
            m.mandal,
            m.village,
            m.fullAddress,
            m.photoDataUrl,
            m.status,
            m.createdAt,
          ],
        );
      }
    }

    if ((await getRowCount(client, "donations")) === 0) {
      for (const d of SEED_DONATIONS) {
        await client.query(
          `INSERT INTO donations (
            id, reference_id, full_name, email_address, phone_number,
            payment_method, amount, notes, status, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
          ON CONFLICT (id) DO NOTHING`,
          [
            d.id,
            d.referenceId,
            d.fullName,
            d.emailAddress,
            d.phoneNumber,
            d.paymentMethod,
            d.amount,
            d.notes,
            d.status,
            d.createdAt,
          ],
        );
      }
    }

    if ((await getRowCount(client, "complaints")) === 0) {
      for (const c of SEED_COMPLAINTS) {
        await client.query(
          `INSERT INTO complaints (
            id, reference_id, full_name, email_address, phone_number, address,
            complaint_type, subject, detailed_description, attachment_name,
            status, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
          ON CONFLICT (id) DO NOTHING`,
          [
            c.id,
            c.referenceId,
            c.fullName,
            c.emailAddress,
            c.phoneNumber,
            c.address,
            c.complaintType,
            c.subject,
            c.detailedDescription,
            c.attachmentName ?? null,
            c.status,
            c.createdAt,
          ],
        );
      }
    }

    const gallerySeedCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'real_media_gallery_v1'`,
    );

    if (gallerySeedCheck.rowCount === 0 && INITIAL_GALLERY_ITEMS.length > 0) {
      for (let idx = 0; idx < INITIAL_GALLERY_ITEMS.length; idx += 1) {
        const item = INITIAL_GALLERY_ITEMS[idx];
        const createdAt = new Date(
          Date.UTC(2026, 11, Math.max(1, 20 - idx)),
        ).toISOString();
        await client.query(
          `INSERT INTO gallery_items (
            id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '', $10)
          ON CONFLICT (id) DO NOTHING`,
          [
            item.id,
            item.title,
            item.category,
            item.type,
            item.src,
            item.thumbnail,
            item.date,
            item.description,
            item.region ?? "central",
            createdAt,
          ],
        );
      }
      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('real_media_gallery_v1', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    const campaignCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'maha_dharna_campaign_v2'`,
    );

    if (campaignCheck.rowCount === 0) {
      const campaignGallery = INITIAL_GALLERY_ITEMS.filter(
        (item) => item.id.includes("maha-dharna") || item.id.includes("roster"),
      );
      for (let idx = 0; idx < campaignGallery.length; idx += 1) {
        const item = campaignGallery[idx];
        const createdAt = new Date(
          Date.UTC(2026, 11, 27, 12, Math.max(0, 30 - idx)),
        ).toISOString();
        await client.query(
          `INSERT INTO gallery_items (
            id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '', $10)
          ON CONFLICT (id) DO UPDATE SET
            title = EXCLUDED.title,
            category = EXCLUDED.category,
            type = EXCLUDED.type,
            src = EXCLUDED.src,
            thumbnail = EXCLUDED.thumbnail,
            date = EXCLUDED.date,
            description = EXCLUDED.description,
            region = EXCLUDED.region,
            updated_at = ''`,
          [
            item.id,
            item.title,
            item.category,
            item.type,
            item.src,
            item.thumbnail,
            item.date,
            item.description,
            item.region ?? "central",
            createdAt,
          ],
        );
      }
      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('maha_dharna_campaign_v2', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    const pollSeedCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'dec27_maha_dharna_poll_v1'`,
    );

    if (pollSeedCheck.rowCount === 0 && INITIAL_POLL.options.length > 0) {
      if ((await getRowCount(client, "poll_options")) === 0) {
        for (let idx = 0; idx < INITIAL_POLL.options.length; idx += 1) {
          const opt = INITIAL_POLL.options[idx];
          await client.query(
            `INSERT INTO poll_options (id, label, label_en, votes, sort_order)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (id) DO NOTHING`,
            [opt.id, opt.label, opt.labelEn ?? "", opt.votes, idx],
          );
        }
        await client.query(
          `INSERT INTO site_content (locale, section, payload_json, updated_at)
           VALUES ('global', 'poll_meta', $1, $2)
           ON CONFLICT (locale, section)
           DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
          [
            JSON.stringify({
              question: INITIAL_POLL.question,
              questionTe: INITIAL_POLL.questionTe,
              active: true,
              version: 1,
            }),
            new Date().toISOString(),
          ],
        );
      }
      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('dec27_maha_dharna_poll_v1', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    await client.query(
      `INSERT INTO site_metrics (key, value) VALUES ('visitor_count', 1)
       ON CONFLICT (key) DO NOTHING`,
    );

    const cloudinarySyncCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'cloudinary_assets_and_text_v1'`,
    );

    if (cloudinarySyncCheck.rowCount === 0) {
      const legacyUrlPairs = new Map<string, string>();
      const registerUrl = (cdnUrl: string) => {
        if (typeof cdnUrl !== "string" || !cdnUrl.includes("/malamahanadu/site-assets/")) {
          return;
        }
        const suffix = cdnUrl.split("/malamahanadu/site-assets/")[1]?.split("?")[0];
        if (suffix) {
          legacyUrlPairs.set(`/sites/malamahanadu/${suffix}`, cdnUrl);
        }
      };

      for (const cdnUrl of Object.values(SITE_ASSETS)) {
        registerUrl(cdnUrl);
      }
      for (const item of INITIAL_GALLERY_ITEMS) {
        registerUrl(item.src);
        registerUrl(item.thumbnail);
      }
      for (const slide of HERO_SLIDES_EN) {
        registerUrl(slide.image);
      }
      for (const item of NEWS_ARTICLES_EN) {
        registerUrl(item.image);
        if (item.posterImage) registerUrl(item.posterImage);
      }

      const replaceLegacyPaths = (raw: string): string => {
        let next = raw;
        for (const [legacyPath, cdnUrl] of legacyUrlPairs) {
          if (next.includes(legacyPath)) {
            next = next.split(legacyPath).join(cdnUrl);
          }
        }
        return next;
      };

      const galleryRows = await client.query<{
        id: string;
        src: string;
        thumbnail: string;
      }>("SELECT id, src, thumbnail FROM gallery_items");
      for (const row of galleryRows.rows) {
        const nextSrc = replaceLegacyPaths(row.src);
        const nextThumb = replaceLegacyPaths(row.thumbnail);
        if (nextSrc !== row.src || nextThumb !== row.thumbnail) {
          await client.query(
            "UPDATE gallery_items SET src = $1, thumbnail = $2 WHERE id = $3",
            [nextSrc, nextThumb, row.id],
          );
        }
      }

      const memberRows = await client.query<{
        id: string;
        photo_data_url: string;
      }>("SELECT id, photo_data_url FROM members WHERE photo_data_url LIKE '/sites/%'");
      for (const row of memberRows.rows) {
        const nextPhoto = replaceLegacyPaths(row.photo_data_url);
        if (nextPhoto !== row.photo_data_url) {
          await client.query(
            "UPDATE members SET photo_data_url = $1 WHERE id = $2",
            [nextPhoto, row.id],
          );
        }
      }

      const contentRows = await client.query<{
        locale: string;
        section: string;
        payload_json: string;
      }>("SELECT locale, section, payload_json FROM site_content");
      for (const row of contentRows.rows) {
        const nextJson = replaceLegacyPaths(row.payload_json);
        if (nextJson !== row.payload_json) {
          await client.query(
            "UPDATE site_content SET payload_json = $1 WHERE locale = $2 AND section = $3",
            [nextJson, row.locale, row.section],
          );
        }
      }

      const nowIso = new Date().toISOString();
      const seedSections: Array<{
        locale: "te" | "en";
        section: string;
        payload: unknown;
      }> = [
        { locale: "te", section: "tickerHeadlines", payload: TICKER_HEADLINES },
        { locale: "te", section: "heroSlides", payload: HERO_SLIDES },
        { locale: "te", section: "newsArticles", payload: NEWS_ARTICLES },
        { locale: "te", section: "keyLeaders", payload: KEY_LEADERS },
        { locale: "te", section: "importantPersons", payload: IMPORTANT_PERSONS },
        { locale: "te", section: "districtPresidents", payload: DISTRICT_PRESIDENTS },
        { locale: "te", section: "visionMission", payload: VISION_MISSION },
        { locale: "te", section: "digitalMovement", payload: DIGITAL_MOVEMENT_CHARTER },
        { locale: "te", section: "coreActivities", payload: CORE_ACTIVITIES },
        { locale: "te", section: "knowledgeCentre", payload: KNOWLEDGE_CENTRE_ARTICLES },
        { locale: "te", section: "governmentSchemes", payload: GOVERNMENT_SCHEMES },
        { locale: "te", section: "regionalInitiatives", payload: REGIONAL_INITIATIVES },
        { locale: "te", section: "googleForms", payload: GOOGLE_FORMS },
        { locale: "te", section: "ads", payload: AD_BANNERS },
        { locale: "en", section: "tickerHeadlines", payload: TICKER_HEADLINES_EN },
        { locale: "en", section: "heroSlides", payload: HERO_SLIDES_EN },
        { locale: "en", section: "newsArticles", payload: NEWS_ARTICLES_EN },
        { locale: "en", section: "keyLeaders", payload: KEY_LEADERS_EN },
        { locale: "en", section: "importantPersons", payload: IMPORTANT_PERSONS_EN },
        { locale: "en", section: "districtPresidents", payload: DISTRICT_PRESIDENTS_EN },
        { locale: "en", section: "visionMission", payload: VISION_MISSION_EN },
        { locale: "en", section: "digitalMovement", payload: DIGITAL_MOVEMENT_CHARTER_EN },
        { locale: "en", section: "coreActivities", payload: CORE_ACTIVITIES_EN },
        { locale: "en", section: "knowledgeCentre", payload: KNOWLEDGE_CENTRE_ARTICLES_EN },
        { locale: "en", section: "governmentSchemes", payload: GOVERNMENT_SCHEMES_EN },
        { locale: "en", section: "regionalInitiatives", payload: REGIONAL_INITIATIVES_EN },
        { locale: "en", section: "googleForms", payload: GOOGLE_FORMS_EN },
        { locale: "en", section: "ads", payload: AD_BANNERS_EN },
      ];

      for (const entry of seedSections) {
        await client.query(
          `INSERT INTO site_content (locale, section, payload_json, updated_at)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (locale, section) DO NOTHING`,
          [entry.locale, entry.section, JSON.stringify(entry.payload), nowIso],
        );
      }

      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('cloudinary_assets_and_text_v1', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    await client.query(
      `INSERT INTO site_metrics (key, value) VALUES ('admin_users_schema_v1', 1)
       ON CONFLICT (key) DO UPDATE SET value = 1`,
    );

    const officialAccounts = [
      {
        platform: "instagram",
        profileName: "Mala Mahanadu (@malamahanadu_org)",
        handle: "@malamahanadu_org",
        profileUrl: "https://www.instagram.com/malamahanadu_org/",
        channelId: "",
        connectionStatus: "needs_credentials",
        syncMode: "meta_ig_graph_or_embed",
      },
      {
        platform: "facebook",
        profileName: "Malamahanadu.org",
        handle: "@malamahanadu.org",
        profileUrl: "https://www.facebook.com/malamahanadu.org",
        channelId: "",
        connectionStatus: "needs_credentials",
        syncMode: "meta_graph_api_or_embed",
      },
      {
        platform: "youtube",
        profileName: "Mala Mahanadu (@Malamahanadu-l5d)",
        handle: "@Malamahanadu-l5d",
        profileUrl: "https://www.youtube.com/@Malamahanadu-l5d",
        channelId: "UChxueGcS0DenFuHBmzUEkYg",
        connectionStatus: "public_rss",
        syncMode: "youtube_api_v3_and_rss",
      },
      {
        platform: "twitter",
        profileName: "MALA MAHANADU (@malamahanadu5)",
        handle: "@malamahanadu5",
        profileUrl: "https://x.com/malamahanadu5",
        channelId: "",
        connectionStatus: "embed_only",
        syncMode: "x_syndication_or_api_v2",
      },
    ];
    const seedTs = new Date().toISOString();
    for (const acc of officialAccounts) {
      await client.query(
        `INSERT INTO social_accounts (
          platform, profile_name, handle, profile_url, channel_id,
          enabled, connection_status, sync_mode, updated_at
        ) VALUES ($1, $2, $3, $4, $5, TRUE, $6, $7, $8)
        ON CONFLICT (platform) DO UPDATE SET
          profile_url = EXCLUDED.profile_url,
          handle = EXCLUDED.handle`,
        [
          acc.platform,
          acc.profileName,
          acc.handle,
          acc.profileUrl,
          acc.channelId,
          acc.connectionStatus,
          acc.syncMode,
          seedTs,
        ],
      );
    }

    await client.query(
      `INSERT INTO site_metrics (key, value) VALUES ('social_media_schema_v1', 1)
       ON CONFLICT (key) DO UPDATE SET value = 1`,
    );

    const bhaindlaSyncCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'bhaindla_srinivas_bio_v1'`,
    );
    if (bhaindlaSyncCheck.rowCount === 0) {
      const defaultsByLocale: Array<{
        locale: "te" | "en";
        leaders: typeof KEY_LEADERS;
      }> = [
        { locale: "te", leaders: KEY_LEADERS },
        { locale: "en", leaders: KEY_LEADERS_EN },
      ];
      for (const entry of defaultsByLocale) {
        const canonical = entry.leaders.find((l) => l.id === "bhaindla-srinivas");
        if (!canonical) continue;
        const rowRes = await client.query<{ payload_json: string }>(
          `SELECT payload_json FROM site_content WHERE locale = $1 AND section = 'keyLeaders'`,
          [entry.locale],
        );
        if ((rowRes.rowCount ?? 0) > 0) {
          try {
            const parsed = JSON.parse(rowRes.rows[0].payload_json) as Array<{
              id?: string;
              image?: string;
            }>;
            if (Array.isArray(parsed)) {
              const targetIdx = parsed.findIndex((l) => l.id === "bhaindla-srinivas");
              if (targetIdx >= 0 && !parsed[targetIdx]?.image) {
                const updated = [...parsed];
                updated[targetIdx] = canonical;
                await client.query(
                  `UPDATE site_content SET payload_json = $1, updated_at = $2 WHERE locale = $3 AND section = 'keyLeaders'`,
                  [JSON.stringify(updated), seedTs, entry.locale],
                );
              } else if (targetIdx === -1) {
                await client.query(
                  `UPDATE site_content SET payload_json = $1, updated_at = $2 WHERE locale = $3 AND section = 'keyLeaders'`,
                  [JSON.stringify([...parsed, canonical]), seedTs, entry.locale],
                );
              }
            }
          } catch {
            // Keep existing malformed row untouched
          }
        }
      }
      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('bhaindla_srinivas_bio_v1', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    const wingSyncCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'important_persons_v1'`,
    );
    if (wingSyncCheck.rowCount === 0) {
      const syncLocales: Array<{
        locale: "te" | "en";
        leaders: typeof KEY_LEADERS;
        important: typeof IMPORTANT_PERSONS;
      }> = [
        { locale: "te", leaders: KEY_LEADERS, important: IMPORTANT_PERSONS },
        { locale: "en", leaders: KEY_LEADERS_EN, important: IMPORTANT_PERSONS_EN },
      ];
      for (const entry of syncLocales) {
        const canonicalKoteswara = entry.leaders.find((l) => l.id === "p-koteswara-rao");
        if (canonicalKoteswara) {
          const rowRes = await client.query<{ payload_json: string }>(
            `SELECT payload_json FROM site_content WHERE locale = $1 AND section = 'keyLeaders'`,
            [entry.locale],
          );
          if ((rowRes.rowCount ?? 0) > 0) {
            try {
              const parsed = JSON.parse(rowRes.rows[0].payload_json) as Array<{
                id?: string;
                image?: string;
              }>;
              if (Array.isArray(parsed)) {
                const idx = parsed.findIndex((l) => l.id === "p-koteswara-rao");
                if (idx >= 0 && !parsed[idx]?.image) {
                  const updated = [...parsed];
                  updated[idx] = canonicalKoteswara;
                  await client.query(
                    `UPDATE site_content SET payload_json = $1, updated_at = $2 WHERE locale = $3 AND section = 'keyLeaders'`,
                    [JSON.stringify(updated), seedTs, entry.locale],
                  );
                }
              }
            } catch {
              // Keep existing malformed row untouched
            }
          }
        }
        await client.query(
          `INSERT INTO site_content (locale, section, payload_json, updated_at)
           VALUES ($1, 'importantPersons', $2, $3)
           ON CONFLICT (locale, section) DO NOTHING`,
          [entry.locale, JSON.stringify(entry.important), seedTs],
        );
      }
      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('important_persons_v1', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    const newBannersCheck = await client.query<{ value: string }>(
      `SELECT value::text FROM site_metrics WHERE key = 'maha_dharna_new_banners_v3'`,
    );
    if (newBannersCheck.rowCount === 0) {
      await client.query(
        `INSERT INTO site_content (locale, section, payload_json, updated_at)
         VALUES
           ('te', 'heroSlides', $1, $3),
           ('en', 'heroSlides', $2, $3)
         ON CONFLICT (locale, section)
         DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
        [JSON.stringify(HERO_SLIDES), JSON.stringify(HERO_SLIDES_EN), seedTs],
      );

      const newsByLocale: Array<{
        locale: "te" | "en";
        articles: typeof NEWS_ARTICLES;
      }> = [
        { locale: "te", articles: NEWS_ARTICLES },
        { locale: "en", articles: NEWS_ARTICLES_EN },
      ];
      for (const entry of newsByLocale) {
        const canonicalMap = new Map(
          entry.articles
            .filter(
              (a) =>
                a.id === "maha-dharna-roster-points-2026" ||
                a.id === "maha-dharna-demands-charter-2026",
            )
            .map((a) => [a.id, a]),
        );
        const rowRes = await client.query<{ payload_json: string }>(
          `SELECT payload_json FROM site_content WHERE locale = $1 AND section = 'newsArticles'`,
          [entry.locale],
        );
        if ((rowRes.rowCount ?? 0) > 0) {
          try {
            const parsed = JSON.parse(rowRes.rows[0].payload_json) as Array<{
              id?: string;
              image?: string;
              posterImage?: string;
            }>;
            if (Array.isArray(parsed)) {
              let changed = false;
              const updated = parsed.map((item) => {
                const canonical = item.id ? canonicalMap.get(item.id) : undefined;
                if (!canonical) return item;
                if (
                  item.image !== canonical.image ||
                  item.posterImage !== canonical.posterImage
                ) {
                  changed = true;
                  return {
                    ...item,
                    image: canonical.image,
                    ...(canonical.posterImage
                      ? { posterImage: canonical.posterImage }
                      : {}),
                  };
                }
                return item;
              });
              if (changed) {
                await client.query(
                  `UPDATE site_content SET payload_json = $1, updated_at = $2 WHERE locale = $3 AND section = 'newsArticles'`,
                  [JSON.stringify(updated), seedTs, entry.locale],
                );
              }
            }
          } catch {
            // Keep existing malformed row untouched
          }
        }
      }

      const targetPosterIds = new Set([
        "gal-roster-facts-poster-2026",
        "gal-roster-demands-poster-2026",
        "gal-maha-dharna-poster-2026",
      ]);
      const updatedGalleryItems = INITIAL_GALLERY_ITEMS.filter((item) =>
        targetPosterIds.has(item.id),
      );
      for (let idx = 0; idx < updatedGalleryItems.length; idx += 1) {
        const item = updatedGalleryItems[idx];
        const createdAt = new Date(
          Date.UTC(2026, 11, 27, 12, Math.max(0, 30 - idx)),
        ).toISOString();
        await client.query(
          `INSERT INTO gallery_items (
            id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '', $10)
          ON CONFLICT (id) DO UPDATE SET
            title = EXCLUDED.title,
            category = EXCLUDED.category,
            type = EXCLUDED.type,
            src = EXCLUDED.src,
            thumbnail = EXCLUDED.thumbnail,
            date = EXCLUDED.date,
            description = EXCLUDED.description,
            region = EXCLUDED.region,
            updated_at = ''`,
          [
            item.id,
            item.title,
            item.category,
            item.type,
            item.src,
            item.thumbnail,
            item.date,
            item.description,
            item.region ?? "central",
            createdAt,
          ],
        );
      }

      await client.query(
        `INSERT INTO site_metrics (key, value) VALUES ('maha_dharna_new_banners_v3', 1)
         ON CONFLICT (key) DO UPDATE SET value = 1`,
      );
    }

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  }
}

/**
 * Returns the shared PostgreSQL connection pool after ensuring schema creation
 * and idempotent seed initialization have completed once.
 */
export async function getDb(): Promise<Pool> {
  const pool = getPoolInstance();
  if (!globalThis.__mmPgInitPromise) {
    globalThis.__mmPgInitPromise = (async () => {
      try {
        const fastReady = await pool.query<{ count: string }>(
          "SELECT COUNT(*)::text AS count FROM site_metrics WHERE key IN ('cloudinary_assets_and_text_v1', 'admin_users_schema_v1', 'social_media_schema_v1', 'bhaindla_srinivas_bio_v1', 'important_persons_v1', 'maha_dharna_new_banners_v3') AND value = 1",
        );
        if (Number(fastReady.rows[0]?.count ?? 0) >= 6) {
          return;
        }
      } catch {
        // Fresh database where site_metrics table does not exist yet
      }

      let client: PoolClient;
      try {
        client = await pool.connect();
      } catch (err) {
        if (!isTransientConnectionError(err)) throw err;
        client = await pool.connect();
      }
      try {
        await ensureSchema(client);
        await seedDatabase(client);
      } finally {
        client.release();
      }
    })().catch((err) => {
      globalThis.__mmPgInitPromise = undefined;
      throw err;
    });
  }
  await globalThis.__mmPgInitPromise;
  return pool;
}

/**
 * Fast-path read helper that executes directly against the PostgreSQL pool on initialized
 * production instances without incurring an extra cold-start schema preflight round-trip.
 * Automatically runs schema/seed initialization if tables do not exist yet (PostgreSQL 42P01).
 */
export async function queryFast<R extends QueryResultRow>(
  sql: string,
  params: unknown[] = [],
): Promise<R[]> {
  if (!globalThis.__mmPgInitPromise) {
    await getDb();
  }
  const pool = getPoolInstance();
  try {
    const res = await pool.query<R>(sql, params);
    return res.rows;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "42P01") {
      await getDb();
      const retryRes = await pool.query<R>(sql, params);
      return retryRes.rows;
    }
    if (isTransientConnectionError(err)) {
      const retryRes = await pool.query<R>(sql, params);
      return retryRes.rows;
    }
    throw err;
  }
}

/** Runs a callback inside an explicit PostgreSQL transaction cleanly. */
export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const pool = await getDb();
  let client: PoolClient;
  try {
    client = await pool.connect();
    await client.query("BEGIN");
  } catch (err) {
    if (!isTransientConnectionError(err)) throw err;
    client = await pool.connect();
    await client.query("BEGIN");
  }
  try {
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // Ignore rollback error if socket already dropped
    }
    throw err;
  } finally {
    client.release();
  }
}

/** Checks PostgreSQL database connectivity cleanly. */
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    const pool = await getDb();
    const res = await pool.query<{ ok: number }>("SELECT 1 AS ok");
    return res.rows[0]?.ok === 1;
  } catch {
    return false;
  }
}
