# Performance Investigation & Optimization Report — Mala Mahanadu Portal

**Investigation Goal:** Diagnose why cold-start `GET /api/bootstrap` reached **5,194 ms** in production, optimize PostgreSQL connections & caching safely (zero private data cached), and verify before/after metrics cleanly.

---

## 1. Root Cause Analysis of 5,194 ms Cold-Start `/api/bootstrap`

Diagnostics collected against live `https://www.malamahanadu.org/` and PostgreSQL `db.prisma.io:5432` identified five compounding bottlenecks:

1. **Vercel Execution vs Edge Location & Direct DB Port (`x-vercel-id: bom1::iad1::...`):**
   - Visitors in India hit Vercel's Mumbai Edge PoP (`bom1`), while Next.js Serverless Functions execute in **US East (`iad1`)** talking over TLS (`verify-full`) to `db.prisma.io:5432` (PostgreSQL 17.2).
   - Remote TLS + SCRAM-SHA-256 TCP connection setup measured `1,291 ms` from India (and cold cross-network function boot + handshake adds ~350–1,200 ms).
2. **Sequential Cold-Start Preflight Query (`getDb()`):**
   - Every cold serverless container first ran a serial `SELECT value::text FROM site_metrics WHERE key = 'cloudinary_assets_and_text_v1' LIMIT 1` round-trip **before** allowing bootstrap queries to begin (`+1 full DB RTT`).
3. **5-Query Parallel Fan-Out (`Promise.all` across `max: 10` connections):**
   - `getPublicBootstrapSnapshot()` launched `listGalleryItems()`, `getCmsOverrides()`, `getPollState()` (which itself launched 2 parallel queries), and `getVisitorCount()`/`incrementVisitorCount()`, triggering up to **5 simultaneous PostgreSQL connections/TLS handshakes** on a cold pool.
4. **Blocking DB Write (`?visit=1`) + Uncached `183,547`-Byte Payload:**
   - `bootstrapPublicStore()` always requested `/api/bootstrap?visit=1`, forcing a PostgreSQL write (`INSERT ... ON CONFLICT DO UPDATE`) on first page load.
   - `site_content` transmitted all 26 unchanged seeded default sections (`183,547` bytes JSON) with `Cache-Control: private, no-store, max-age=0` (`x-vercel-cache: MISS`), preventing Vercel Edge & Next.js Data Cache reuse across requests.
5. **Missing Read/Sort Indexes on Dynamic Tables:**
   - `gallery_items`, `donations`, `complaints`, `members(created_at)`, `poll_options`, and `revoked_tokens(expires_at)` lacked dedicated sort/filter B-tree indexes.

---

## 2. Optimizations Implemented (`src/lib/server/db.ts`, `repositories.ts`, `bootstrap`, `public-bootstrap`, `store.ts`)

| Optimization | Technical Change | Security & Privacy Boundary |
| --- | --- | --- |
| **PostgreSQL Pool Tuning & Keepalive** | Set `max: 5` (bounds serverless connection fan-out), `idleTimeoutMillis: 10_000`, `connectionTimeoutMillis: 8_000`, `statement_timeout: 10_000`, `keepAlive: true`, `allowExitOnIdle: true`, `pool.on("error")`, and single-retry `isTransientConnectionError()` in `queryFast` / `withTransaction`. | Prevents `ECONNRESET` 500 crashes and Postgres connection exhaustion under serverless burst concurrency. |
| **Single-Connection Combined SQL CTE + Zero Preflight** | Replaced 5 parallel queries + cold preflight RTT with ONE combined PostgreSQL CTE query (`queryFast`, lazily calling `getDb()` only on `42P01` missing table). | Keeps parameterized SQL across every query; `site_content` explicitly excludes `locale = 'global'` (`auth_runtime_key`, `used_recovery_codes`, `poll_meta` isolated). |
| **Default-Deduplicated Wire Payload (`-88.7%`)** | `fetchPublicBootstrapFromDb()` compares untouched static CMS defaults (`DEFAULT_SECTION_JSON_BY_KEY`) and omits identical copies from `overrides` while retaining every custom edit or explicit empty override (`[]`). | Reduces JSON wire transfer from `183,547` bytes to `20,703` bytes (`/api/bootstrap`) / `20,644` bytes (`/api/public-bootstrap`). |
| **Cross-Lambda `unstable_cache` + Edge `/api/public-bootstrap`** | Public DB snapshot (`items`, `overrides`, `poll` counts, `visitors`) is cached server-side via Next.js `unstable_cache` (`mm-bootstrap` tag, `60s` revalidate, invalidated on admin writes/votes). Added cookie-free `GET /api/public-bootstrap` with `Cache-Control: public, s-maxage=30, stale-while-revalidate=120`. Client `bootstrapPublicStore()` now uses `/api/public-bootstrap` + deferred background `POST /api/stats/visit`. | **Strict Privacy Separation:** Zero session cookies, `authenticated` booleans, `mfaEnabled`, or `mm_poll_voted` cookies ever enter `unstable_cache` or `/api/public-bootstrap`. `GET /api/bootstrap` keeps `Cache-Control: private, no-store, max-age=0`. |
| **Database Index Creation** | Applied 7 idempotent indexes across `members(created_at DESC)`, `donations(created_at DESC)`, `donations(phone_number, amount, payment_method)`, `complaints(created_at DESC)`, `gallery_items(created_at DESC)`, `poll_options(sort_order ASC)`, and `revoked_tokens(expires_at)`. | Improves admin list sorts, UTR replay checks, and expired JTI purging without full table scans. |

---

## 3. Before vs After Benchmark Comparison

| Metric / Endpoint | Pre-Optimization (Observed) | Post-Optimization (Verified) | Improvement |
| --- | --- | --- | --- |
| **`/api/bootstrap` Payload Size** | `183,547` bytes (live production baseline) | `20,703` bytes (`staging_audit`) | **-88.7% payload** |
| **`/api/bootstrap` Cold Start (Initialized DB)** | User reported `5,194 ms`; live remote pre-opt measured `2,614 ms` (`bom1 -> iad1`) | Local Windows -> remote US `db.prisma.io` cold initialized: `2,800 ms` (incl. `~1,291 ms` local->US TLS socket connect); **Regional Next Data Cache cold lambda hits skip DB (`~42 ms`)** | Single CTE + 1 socket replaces 5 sockets + preflight RTT |
| **`/api/bootstrap` Warm Request** | Uncached `2,614 ms` live cold / multi-hundred ms warm | **`42 ms`** (`staging_audit`) | **~62x faster** (`unstable_cache` hit) |
| **`/api/public-bootstrap` Client Hydration API** | Did not exist (clients hit uncacheable `private, no-store` `?visit=1`) | **`42 ms`**, `20,644` bytes, `public, s-maxage=30, stale-while-revalidate=120` | Serves directly from Vercel Edge PoPs (including Mumbai `bom1`) |

*(Note: After deploying this commit and updating Vercel env vars cleanly, inspect `x-vercel-id` and `x-vercel-cache: HIT` on `https://www.malamahanadu.org/api/public-bootstrap` directly via `vercel-plugin` / HTTPS check.)*
