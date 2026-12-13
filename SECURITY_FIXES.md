# Security Fixes Changelog — Mala Mahanadu Portal

All fixes below are implemented in code, verified via `npm run check` (`eslint`, `tsc --noEmit`, `next build`), and tested against the hardened standalone server at `http://127.0.0.1:3099`.

---

## 1. Authentication, Password Hashing, MFA, & Sessions
- **`src/lib/server/auth.ts`**:
  - Deleted hardcoded default credentials and static HMAC secret fallback.
  - Added OWASP `scrypt` (`N=16384, r=8, p=1`, timing-safe compare) password hashing and verification (`hashPasswordScrypt`, `verifyPasswordScrypt`).
  - Added persistent 256-bit CSPRNG runtime secret fallback in SQLite metadata (`getSessionSecret`) when `SESSION_SECRET` env var is absent.
  - Added optional RFC 6238 Base32 TOTP 6-digit MFA verification (`verifyTotpCode`, `isAdminMfaConfigured`) controlled by `ADMIN_TOTP_SECRET`.
  - Added session payload versioning (`ver` via `ADMIN_SESSION_VERSION` + credential digest), `role: "admin"`, `jti`, `12h` max expiry, and persistent `revoked_tokens` revocation (`revokeSessionToken`).
- **`src/app/api/auth/login/route.ts` & `src/app/api/auth/logout/route.ts`**:
  - Added `requireSameOrigin`, `8 KB` body limit, `5`-attempt/15-minute brute-force lockout (`429` + `Retry-After`), `503` unconfigured credential guard, structured `AUTH_*` telemetry, `SameSite=Strict; HttpOnly` cookies, and logout JTI revocation.
- **`src/app/admin-login/page.tsx` & `src/lib/malamahanadu-store.ts`**:
  - Eliminated `localStorage["adminToken"]` completely; admin UI auth state is stored strictly in memory and synchronized via `/api/bootstrap` and `/api/auth/session` `HttpOnly` cookie checks.
  - Added `useAdminMfaEnabled()`, `refreshAdminSessionStatus()`, and conditional 6-digit TOTP input field with rate-limit/MFA error feedback.
- **`scripts/setup-admin-secrets.mjs` & `.env.example` & `README.md`**:
  - Created standalone CLI generator outputting `scrypt` hashes, 256-bit `SESSION_SECRET`, and optional Base32 `ADMIN_TOTP_SECRET`; scrubbed default credentials from `README.md`.

---

## 2. Backend API Hardening, Access Control, & Rate Limiting
- **`src/lib/server/http.ts`**:
  - Implemented `requireSameOrigin(request)` (strict `Sec-Fetch-Site`, `Origin`, and `Referer` checks) enforced automatically in `requireAdmin()` and public mutation routes.
  - Replaced unbounded `parseJsonBody()` with strict size-bounded reading (`413` rejection on oversized `Content-Length` or UTF-8 payload).
  - Added `privateNoStore` header support (`private, no-store, max-age=0`) and `sameSite` selection in `buildCookieOptions()`.
- **`src/lib/server/rate-limit.ts`**:
  - Created dual in-memory + SQLite `rate_limits` rate limiter (`consumeRateLimit`, `isLoginLocked`, `recordFailedLoginAttempt`, `clearFailedLoginAttempts`) with automatic temporary cooldowns (`429` + `Retry-After`).
- **`src/lib/server/security-log.ts` & `src/app/api/admin/security/route.ts`**:
  - Created structured JSON `[SECURITY_EVENT]` / `[SECURITY_ALERT]` logger persisting sanitized events (zero passwords/tokens/Aadhaar/raw IPs) to a capped `500`-row `security_events` SQLite table and exposing an admin-only `GET /api/admin/security` posture & audit feed.
- **API Route Updates (`src/app/api/**`)**:
  - `stats/route.ts`: Locked behind `requireAdmin()` + `privateNoStore`.
  - `stats/visit/route.ts`: Added `requireSameOrigin` + `20/min` rate limit.
  - `health/route.ts`: Stripped runtime/DB internals & internal error details for public callers.
  - `members/route.ts`, `[id]/route.ts`, `verify/[memberId]/route.ts`: Enforced rate limits, `5 MB` cap, removed leaked Member ID from Aadhaar duplicate `409` error, enforced `isValidRecordId()`, logged admin updates/deletes.
  - `complaints/*`, `donations/*`, `track/route.ts`: Added rate limits (`10/10m`, `15/min`), size limits (`3.5 MB`, `64 KB`, `16 KB`), `isValidRecordId()`, CSRF protection on `/api/track`, and `ADMIN_ACTION` logs.
  - `poll/route.ts`: Added `requireSameOrigin`, `15/min` rate limit, `8 KB`/`32 KB` caps, `httpOnly: true` poll cookie, `privateNoStore`, and `ADMIN_ACTION` logging.
  - `content/route.ts`, `gallery/route.ts`, `gallery/[id]/route.ts`: Enforced payload limits (`600 KB`, `128 KB`), `isValidRecordId()`, and `ADMIN_ACTION` logs.
  - `upload/route.ts` & `uploads/[filename]/route.ts`: Added `20/10m` upload throttle, actual byte-buffer recheck, `UPLOAD_REJECTED` logging, canonical `path.resolve` prefix guard, cross-site hotlink rejection (`403`), and `Content-Security-Policy: default-src 'none'; sandbox` + `Cross-Origin-Resource-Policy: same-site`.

---

## 3. Database Security, Validation, & Backup Tooling
- **`src/lib/server/db.ts`**:
  - Added `revoked_tokens`, `security_events`, and `rate_limits` schemas.
  - Applied restrictive `0o700` directory and `0o600` database file modes; added `/*turbopackIgnore: true*/` to prevent dynamic path tracing of unrelated repo files into serverless bundles.
- **`src/lib/server/repositories.ts`**: Replaced SQL template string interpolation in `allocateNextSequence()` with explicit constant SQL queries.
- **`src/lib/server/validators.ts`**: Added `<script>`, inline `on*=` handler, and `__proto__`/`constructor`/`prototype` key rejection plus `512 KB` CMS size cap and `isValidRecordId()`.
- **`scripts/backup-sqlite.mjs`**: Added atomic `VACUUM INTO` SQLite backup script with `0o600` mode enforcement and read-only `PRAGMA integrity_check` verification.

---

## 4. Network Proxy, Security Headers, Frontend Protection, & SEO
- **`src/proxy.ts`**: Implemented Next.js 16 Proxy enforcing sensitive path blocking (`404`), scanner/cloner bot blocking (`403`), cross-site media hotlink protection (`403`), dual burst throttling (`300/10s` pages, `60/10s` APIs), server-side `/admin/*` session guard (`307`), `X-Robots-Tag: noindex, nofollow` on private routes, and HTTPS-conditional `Strict-Transport-Security`.
- **`next.config.ts`**: Added `poweredByHeader: false`, `productionBrowserSourceMaps: false`, production `compiler.removeConsole`, and global `Content-Security-Policy` + 7 defense-in-depth headers.
- **`src/app/layout.tsx`**: Added explicit `copyright` and `content-owner` ownership metadata.
- **`src/app/robots.ts` & `src/app/page-sitemap.xml/route.ts`**: Disallowed AI scrapers while keeping `Googlebot`/`Bingbot` open and added `/page-sitemap.xml` (`200 application/xml`) for Google Search Console compatibility.
- **Dependencies**: Resolved `cross-spawn` (Critical) and `minimatch` (Low) via `npm audit fix`.
