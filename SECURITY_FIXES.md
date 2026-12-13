# Security Fixes Summary — Mala Mahanadu Portal

All application-level security, performance, and QA fixes below are committed cleanly and verified via `npm run check` (`eslint`, `tsc --noEmit`, `next build`) plus isolated `staging_audit` API & multi-viewport Playwright E2E suites.

---

## 1. Authentication, MFA, Recovery Codes, & Session Hardening
- **`src/lib/server/auth.ts`**:
  - Implemented `verifyAdminCredentialsWithRecovery()` supporting OWASP `scrypt`, RFC 6238 6-digit TOTP (`ADMIN_TOTP_SECRET`), and single-use SHA-256 recovery codes (`ADMIN_RECOVERY_CODES_HASHES`).
  - Added `consumeRecoveryCode()` executing inside `withTransaction` (`pg_advisory_xact_lock(23772002)`) persisting used digests to `site_content (locale='global', section='used_recovery_codes')` so each code works strictly once.
  - Added fail-closed `isTokenRevoked()` (`return true` on DB error) + process-level `__mmRevokedJtis` cache + PostgreSQL `revoked_tokens` table + `12h` expiry + `HttpOnly; SameSite=Strict` cookies.
- **`src/app/api/auth/login/route.ts` & `src/app/admin-login/page.tsx` & `src/app/api/admin/security/route.ts`**:
  - Emits `AUTH_MFA_RECOVERY_USED` high-severity security audit log when a recovery code signs in; reports `recoveryCodesConfigured` in `/api/admin/security`; updated MFA input UI to accept either 6-digit TOTP or `XXXX-XXXX-XXXX` recovery codes.
- **`scripts/setup-admin-secrets.mjs` & `.env.example`**:
  - Updated `--with-mfa` generator to output `ADMIN_TOTP_SECRET`, `ADMIN_RECOVERY_CODES_HASHES`, and 8 one-time recovery codes cleanly for admin backup storage.
- **`src/lib/server/rate-limit.ts` & `src/lib/server/security-log.ts`**:
  - Prioritized platform-verified IP headers (`x-vercel-forwarded-for` -> `cf-connecting-ip` -> `x-real-ip` -> `x-forwarded-for`) across edge and API handlers; enforced per-IP (`#6`) + distributed cross-IP account-wide (`#17`) `429` lockouts.

## 2. Cloudinary Authorization, Signed Uploads, & Sandbox CSP Fix
- **`src/lib/server/cloudinary.ts`**:
  - Rejected placeholder masked secret strings (`^\*+$`) in `isRealSecretValue()`.
  - Added `extractManagedCloudinaryAsset()`, `destroyCloudinaryAsset()` (restricted strictly to mutable `malamahanadu/admin-images`, `malamahanadu/admin-videos`, and `malamahanadu/members` folders), `buildSignedAssetSignature()`, and `verifySignedAssetSignature()`.
- **`src/app/api/upload/route.ts` & `src/app/api/gallery/[id]/route.ts`**:
  - Added authenticated `DELETE /api/upload` gated by `requireAdmin()` + folder allowlist regex + `ADMIN_ACTION` logging; hooked automatic unreferenced CDN asset deletion into `DELETE /api/gallery/[id]`.
- **`next.config.ts` & `src/app/api/uploads/[filename]/route.ts`**:
  - Excluded `/api/uploads/` from `next.config.ts`'s page-level `Content-Security-Policy` rule so `/api/uploads/[filename]` enforces **`Content-Security-Policy: default-src 'none'; sandbox`**.
  - Required HMAC `?exp=&sig=` token or admin session on `priv-*` fallback uploads (`401` unsigned, `private, no-store` signed `200`).

## 3. API Validation, Replay/Race Prevention, & Anti-Cloning Controls
- **`src/lib/server/repositories.ts`, `validators.ts`, `src/app/api/donations/route.ts`, `members/route.ts`**:
  - Added `isPrivateOrLoopbackHost()` SSRF check in `isSafePortalUrl()`.
  - Added `DuplicateDonationError` + `extractDonationTransactionRef()` inside `createDonation()` advisory-locked transaction blocking duplicate UTR refs & identical 10-minute replays (`409`), while forcing `status = 'pending'`.
  - Moved active Aadhaar uniqueness check inside `createMember()`'s transaction (`DuplicateAadhaarError` -> `409`).
- **`src/proxy.ts`**:
  - Fail-closed `verifyProxyAdminCookie()` (`envSecret.length >= 16`); blocked all 6 root report filenames (`SECURITY*.md`, `VULNERABILITIES_REPORT.md`, `PERFORMANCE_REPORT.md`, `API_TEST_RESULTS.md`, `PRODUCTION_READINESS.md`), `AGENTS.md`, `.env*`, `.git*`, `/backups/` with `404`; blocked scanners (`HTTrack`/`sqlmap`/`Scrapy`) with `403`, cross-site media hotlinks (`403`), and API scraping bursts (`429` after 60/10s) while keeping `Googlebot`, `Bingbot`, `/robots.txt`, `/sitemap.xml`, and `/page-sitemap.xml` open.

## 4. Database Pooling, Query Consolidation, Caching, & UI Polish
- **`src/lib/server/db.ts` & `repositories.ts`**:
  - Tuned serverless `Pool` (`max: 5`, `idleTimeoutMillis: 10_000`, `keepAlive: true`, `allowExitOnIdle: true`, `pool.on("error")`, and single-retry `isTransientConnectionError()`).
  - Applied `7` new PostgreSQL indexes on `members`, `donations`, `complaints`, `gallery_items`, `poll_options`, and `revoked_tokens`.
  - Consolidated 5 bootstrap queries into 1 single CTE via `queryFast()` (skipping cold preflight query), stripped unchanged CMS defaults (`183,547` -> `20,703` bytes), wrapped public data in Next.js `unstable_cache` (`mm-bootstrap` tag + `revalidateTag`), and added edge-cacheable `/api/public-bootstrap` (`s-maxage=30, stale-while-revalidate=120`) alongside deferred `/api/stats/visit` tracking.
- **`src/components/sites/malamahanadu/HomePortal.tsx`, `MembershipIdCard.tsx`, `SeoStructuredData.tsx`, `malamahanadu-store.ts`, `admin/gallery/page.tsx`**:
  - Replaced QR SVG `dangerouslySetInnerHTML` with PNG Data URL `<img />`; added `safeSerializeJsonLd()`; fixed empty-poll `LIVE` badge & empty-leader guards; invalidated client bootstrap cache immediately on admin mutations; constrained Admin Gallery modal scroll height cleanly.
