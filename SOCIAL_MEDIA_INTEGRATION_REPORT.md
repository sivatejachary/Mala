# Mala Mahanadu — Social Media Integration Report

**Production URL:** `https://www.malamahanadu.org/`  
**Dedicated Page:** `https://www.malamahanadu.org/social-media`  
**Admin Dashboard:** `https://www.malamahanadu.org/admin/social-media`  
**Latest Production Deployment:** `dpl_FD5SF5rgvU9F8MjCTKgXyhooQFbP` (Commit `0b7f2fb`, State: `READY`)

---

## 1. Executive Summary & Live Sync Status

All four official Mala Mahanadu social media channels have been integrated with a PostgreSQL-backed synchronization engine, the homepage sidebar social showcase (paired directly with `/api/social-feeds` and linking to `/social-media`), the dedicated `/social-media` feed page, and the protected `/admin/social-media` dashboard — using **zero dummy posts, zero hardcoded sample feeds, and zero paid third-party subscriptions**.

| Platform | Official Account | Live Production Status | Post Count | Auto-Sync Mechanism | Individual Post Embed Support |
| --- | --- | --- | --- | --- | --- |
| **YouTube** | `https://www.youtube.com/@Malamahanadu-l5d` (`@Malamahanadu-l5d`, Channel `UChxueGcS0DenFuHBmzUEkYg`) | `public_rss` (Active) | `0` | Official YouTube Atom RSS feed (automatic, free); upgrades automatically to YouTube Data API v3 when `YOUTUBE_API_KEY` is set | Full (`youtube-nocookie.com` iframe + `maxresdefault` / `hqdefault` thumbnail + free oEmbed metadata) |
| **X (Twitter)** | `https://x.com/malamahanadu5` (`@malamahanadu5`) | `connected` on Vercel (`0` tweets); `rate_limited` when queried from local dev IP | `0` | Free public X syndication endpoint (`syndication.twitter.com`); upgrades to X API v2 only if `X_BEARER_TOKEN` is supplied | Official post embed (`platform.twitter.com/embed/Tweet.html`) + free `publish.twitter.com/oembed` metadata |
| **Instagram** | `https://www.instagram.com/malamahanadu_org/` (`@malamahanadu_org`) | `needs_credentials` | `0` | Instagram Graph API (`IG_USER_ID` + `IG_ACCESS_TOKEN` / `META_PAGE_ACCESS_TOKEN` required by Meta for automated feed pulls) | Supported via Admin manual post/reel URL (`/p/...`, `/reel/...` embedded cleanly via `/embed`) |
| **Facebook** | `https://www.facebook.com/malamahanadu.org` (`@malamahanadu.org`) | `needs_credentials` | `0` | Meta Graph API (`META_PAGE_ACCESS_TOKEN` + `META_FB_PAGE_ID` required by Meta for Page feed pulls) | Supported via Admin manual post/video URL (`facebook.com/plugins/post.php` / `video.php`) |

Because all four official accounts currently contain zero published posts (or require Meta Graph API credentials), both the homepage Social Media box and `/social-media` render an honest empty state displaying verified links to all four official profiles rather than fabricated placeholder posts.

---

## 2. Implementation Architecture & Modified Files

### 2.1 Backend & Database Layer
- `src/types/malamahanadu.ts` — Added `SocialPlatform`, `SocialMediaType`, `SocialConnectionStatus`, `SocialAccountRecord`, `SocialPostRecord`, and `SocialSyncLogRecord`.
- `src/lib/server/db.ts` — Added PostgreSQL schema creation (`social_accounts`, `social_posts`, `social_sync_logs`) plus composite feed indexes (`idx_social_posts_feed`, `idx_social_posts_platform_pub`, `idx_social_posts_featured`, `idx_social_sync_logs_created_at`) and idempotent seeding of the 4 official accounts. Updated fast-path schema marker (`'social_media_schema_v1'`).
- `src/lib/server/social-repository.ts` — Parameterized PostgreSQL queries, single-query window total count (`COUNT(*) OVER()`), deduplicated upserts (`ON CONFLICT (platform, external_post_id)`), upstream deletion reconciliation (`deleted_upstream = TRUE` only on complete authoritative sync batches, never during errors), strict HTTPS URL validation (`sanitizeExternalHttpsUrl`), and HTML/XSS tag stripping (`sanitizePlainText`).
- `src/lib/server/social-sync.ts` — Independent `Promise.allSettled` platform connectors for Instagram, Facebook, YouTube, and X, wrapped with a 15-minute cooldown (`AUTO_SYNC_INTERVAL_MS = 15 * 60 * 1000`), warm-container memory check (`globalThis.__mmSocialLastAutoCheckAt`), and single-flight deduplication mutex. Existing posts are preserved intact during API rate limits (`429`) or credential errors.
- `src/lib/server/social-manual.ts` — Strict SSRF-safe URL parser (`ALLOWED_SOCIAL_HOSTS` allowlist) for manual `/admin/social-media` post/reel/video/tweet additions, deterministic ID normalization (`youtu.be` and `youtube.com/watch?v=` resolve to the same `external_post_id`), official embed URL generation, and free oEmbed caption lookup for YouTube and X.

### 2.2 API Endpoints & Scheduling
- `src/app/api/social-media/route.ts` — Public read-only `GET` endpoint supporting `platform`, `media` (`photo`, `video`, `text`), `q` search, `featured`, `limit`, and `offset`. Triggers non-blocking background auto-sync on 15-minute cooldown and returns CDN cache headers (`s-maxage=60, stale-while-revalidate=300`).
- `src/app/api/social-feeds/route.ts` — Backwards-compatible summary feed route updated to read from `social-repository.ts` and `syncSocialMediaPlatforms`.
- `src/app/api/social-sync/cron/route.ts` — Scheduled `GET`/`POST` background sync route protected by constant-time `timingSafeEqual` verification of `Authorization: Bearer <CRON_SECRET>` or active admin session.
- `src/app/api/admin/social-media/route.ts` & `src/app/api/admin/social-media/[id]/route.ts` — Admin-protected `GET`, `POST`, `PATCH`, `DELETE` endpoints enforcing session auth (`requireAdmin`), CSRF Origin checks (`requireSameOrigin`), PostgreSQL-backed rate limiting, and audit logging (`logSecurityEvent`).
- `vercel.json` — Configured Vercel Schedules (`social-media-sync`, `*/15 * * * *`, `POST /api/social-sync/cron`, `jitter: 15`).

### 2.3 Frontend UI, Navigation & SEO
- `src/components/sites/malamahanadu/HomePortal.tsx` — Kept the existing Section 9 Social Media box (`@malamahanadu.org`, `@malamahanadu5`, `@malamahanadu_org`, `@Malamahanadu-l5d`) powered by `/api/social-feeds` + PostgreSQL 15-min auto-sync and added a compact `View All Social Media Updates` link to `/social-media`, avoiding any duplicate full-width homepage social box.
- `src/components/sites/malamahanadu/SocialMediaUpdatesSection.tsx` — Reusable grid showcase component with `All Updates | Facebook | Instagram | YouTube | X` tabs (superseded on `/` by the existing Section 9 Social Media box per owner UI preference).
- `src/components/sites/malamahanadu/SocialPostCard.tsx` — Card component displaying platform logo, profile name, formatted Telugu/English date, `aspect-video` image/carousel/video thumbnail, expandable caption (`Read More` toggle), native Share / clipboard copy action, and `View Original Post` external link.
- `src/components/sites/malamahanadu/SocialMediaModal.tsx` — Accessible lightbox modal with keyboard Escape/Arrow support, multi-image carousel navigation, and embedded video/post iframe preview.
- `src/app/social-media/page.tsx` & `src/app/social-media/layout.tsx` — Dedicated bilingual `/social-media` page with official channel counter bar, search box, platform filters, media-type filters, and `Load More Updates` pagination.
- `src/app/admin/social-media/page.tsx` & `src/components/sites/malamahanadu/AdminShell.tsx` — Full admin portal section with per-platform connection status cards, `Sync All` and per-platform sync buttons, enable/disable switches, manual post/reel URL importer, hide/show/pin/feature/delete controls, and sync history logs.
- `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/lib/malamahanadu-data.ts`, `src/lib/malamahanadu-data-en.ts`, `src/lib/malamahanadu-i18n.ts` — Added `/social-media` SEO metadata, bilingual navigation menu links, and dynamic XML sitemap inclusion.
- `next.config.ts` & `.env.example` — Added Cloudinary/YouTube/Meta/X `img-src` and `frame-src` CSP directives and documented optional social environment variables.

---

## 3. Verification Results

### 3.1 Static Analysis & Production Build (`npm run check`)
Executed after the final code edit (fixing redundant re-click skeleton states in `SocialMediaUpdatesSection.tsx` and `src/app/social-media/page.tsx`):
- `npm run lint` (`eslint`): **PASS** (0 errors)
- `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm run build` (`next build` Next.js 16.4.6 Turbopack): **PASS** (33/33 routes generated cleanly; exit code `0`, `1m30s`)

### 3.2 Isolated Staging API & Security Suite (`verify-social-integration.mjs`)
Executed against an isolated PostgreSQL schema (`staging_social_audit`, dropped cleanly on exit) with temporary staging credentials so zero dummy records touched production:
- `[1]–[2]` Isolated schema creation & Next.js staging server startup (`http://127.0.0.1:3098`): **PASS**
- `[3]–[4]` Public `GET /api/social-media`: **PASS** (`4216ms` cold auto-sync across 4 accounts; `943ms` warm local->US-East DB query; 4 official handles verified, 0 dummy posts)
- `[5]` Auth boundary: **PASS** — unauthenticated `/api/admin/social-media` & invalid `CRON_SECRET` rejected with `HTTP 401`
- `[6]` Cron sync: **PASS** — `POST /api/social-sync/cron` with valid Bearer token returned `HTTP 200` and logged all 4 platforms
- `[7]` CSRF protection: **PASS** — cross-site `Origin: https://evil.example` rejected with `HTTP 403` even with admin session cookie
- `[8]` SSRF & input validation: **PASS** — `http://127.0.0.1:8080/secret`, `https://evil.example.com/post/1`, `javascript:alert(1)`, and root profile URLs rejected with `HTTP 400`
- `[9]` Deduplication, XSS & Telugu UTF-8: **PASS** — submitting `youtube.com/watch?v=...` and `youtu.be/...` upserted into `1` row; `<script>` and `onerror=` attributes stripped; Telugu text intact; `youtube-nocookie.com` embed normalized
- `[10]` Filtering & bilingual search: **PASS** — `platform=youtube`, `media=text`, and Telugu `q=మహానాడు` filters returned exact matches
- `[11]` Upstream failure resilience: **PASS** — X sync rate-limit preserved existing DB posts without data loss
- `[12]` Admin toggles & moderation: **PASS** — platform enable/disable, hide/show visibility, and deletion enforced cleanly
- `[13]` Page routes & sync logs: **PASS** — `/`, `/social-media`, `/admin-login` returned `200`; unauthenticated `/admin/social-media` redirected `307`; 10 sync logs persisted in PostgreSQL
- `[14]` Schema cleanup (`DROP SCHEMA staging_social_audit CASCADE`): **PASS**

### 3.3 Playwright Browser End-to-End Verification
1. **Staging UI Flow (`http://127.0.0.1:3098` with temporary isolated schema `staging_social_browser`, dropped cleanly afterwards):**
   - Admin 2FA login (`/admin-login`), `/admin/social-media` Sync All, adding 4 staging posts (YouTube video, X Telugu post, Instagram reel, Facebook image), Homepage `#social-media-updates` tab filtering, modal video iframe open + Escape close, Share feedback, Desktop (`1280x800`, 3 columns, `scrollWidth=1273 <= 1280`), Tablet (`768x1024`, 2 columns, `scrollWidth=761 <= 768`), Mobile (`390x844`, 1 column, `scrollWidth=383 <= 390`), `/social-media` search + language switch (`English <-> తెలుగు`), hide & delete cleanup: **PASS** (`0` console errors, `0` same-origin `>= 400` responses; fixed minor active-tab re-click skeleton bug discovered during this run before pushing to production).
2. **Live Production (`https://www.malamahanadu.org/` & `/social-media` on commit `0b7f2fb`):**
   - Verified `200 OK` on `/`, `/social-media`, `/sitemap.xml` (`1569ms` `/` HTML, `804ms` `/social-media` HTML, `3006ms` `sitemap.xml` including `/social-media`, `957ms` `page-sitemap.xml` including `/social-media`, `444ms` `robots.txt`).
   - Verified `/api/social-media`: initial production cold sync `5162ms` (`200 OK`, `accounts=4`, `posts=0`), warm follow-up `1871ms` (`200 OK`, `x-vercel-cache: HIT`).
   - Live browser verifier confirmed all 5 tabs, 4 official channel cards with exact handles and `0` counts, Telugu/English toggle, filter re-click non-stalling fix, and `0` horizontal overflow across `1280x800`, `768x1024`, and `390x844` with `0` console errors and `0` same-origin HTTP errors.

---

## 4. Security Summary

- **Zero exposed secrets:** All social tokens (`YOUTUBE_API_KEY`, `META_PAGE_ACCESS_TOKEN`, `IG_ACCESS_TOKEN`, `X_BEARER_TOKEN`, `CRON_SECRET`) are strictly read inside `src/lib/server/*` modules and excluded from client bundles. Local secret `.env.local` stays untracked.
- **SQL injection prevention:** All queries in `social-repository.ts` and `db.ts` use bound PostgreSQL `$1..$N` parameters (`pg`).
- **XSS prevention:** Incoming captions and author names from external feeds and admin inputs pass through `sanitizePlainText` (stripping HTML tags/attributes) before DB persistence and render as escaped React text nodes (`dangerouslySetInnerHTML` is never used).
- **SSRF & Open Redirect prevention:** All external URLs pass `sanitizeExternalHttpsUrl` (HTTPS only, rejecting loopback/private/RFC1918/metadata hosts), and manual social URL parsing restricts domains strictly to `ALLOWED_SOCIAL_HOSTS` (`instagram.com`, `facebook.com`, `fb.watch`, `youtube.com`, `youtu.be`, `x.com`, `twitter.com`).
- **CSP compliance:** `next.config.ts` permits only official embed frames (`youtube-nocookie.com`, `youtube.com`, `instagram.com`, `facebook.com`, `platform.twitter.com`) and CDN media hosts while maintaining strict `script-src`, `object-src 'none'`, `X-Frame-Options: SAMEORIGIN`, and `Strict-Transport-Security`.

---

## 5. Required Manual Account Configuration (Vercel Environment Variables)

Currently configured in Vercel (`prj_ZEAbolUn0S7gvTixvvTyWVqYIzCX`): `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_VERSION`, `ADMIN_USERNAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_CLOUD_NAME`, `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, `SESSION_SECRET`.

To enable automatic cron execution and automated Meta/YouTube Graph API pulls in **Vercel Dashboard -> Project `mala` -> Settings -> Environment Variables (Production)**, add these optional/recommended server variables and redeploy:

1. **`CRON_SECRET`** *(Recommended for scheduled `/api/social-sync/cron` runs every 15 min)*:  
   Set any high-entropy random hex/base64 string (`>= 16` chars). Without it, on-demand 15-minute auto-sync still operates whenever `/api/social-media` is visited, while scheduled cron requests return `503`.
2. **Instagram & Facebook Automatic Sync (`META_PAGE_ACCESS_TOKEN`, `META_FB_PAGE_ID`, `IG_USER_ID`, `IG_ACCESS_TOKEN`)**:
   - Convert `@malamahanadu_org` to an Instagram Professional (Creator/Business) account and link it to the official Facebook Page `@malamahanadu.org`.
   - In Meta for Developers, generate a long-lived Page Access Token with `pages_read_engagement`, `pages_show_list`, `instagram_basic`, and (optionally) `instagram_manage_insights`, then copy your Page ID (`META_FB_PAGE_ID`) and IG Business User ID (`IG_USER_ID`).
3. **YouTube Optional Quota Upgrade (`YOUTUBE_API_KEY`)**:
   - Not strictly required because official free YouTube Channel RSS is already active and working cleanly (`UChxueGcS0DenFuHBmzUEkYg`). Set a Google Cloud **YouTube Data API v3** key if higher-volume channel metadata or Shorts classification beyond 15 recent uploads is needed.
4. **X (Twitter) Bearer Token (`X_BEARER_TOKEN`)**:
   - Leave unset unless you choose to enroll in an X Developer API tier; free public syndication and individual `/admin/social-media` tweet embeds are already active at `$0` cost.
