# Security Fixes Changelog — Mala Mahanadu Portal

All application fixes below are implemented in code, compiled cleanly via `npm run check` (`eslint`, `tsc --noEmit`, `next build`), and tested against the standalone production build at `http://127.0.0.1:3099`.

---

## 1. Authentication, MFA, Sessions, & Revocation
- **`src/lib/server/auth.ts`**:
  - Removed all hardcoded credentials and static signing fallbacks; admin login returns `503` if neither `ADMIN_PASSWORD_HASH` nor `ADMIN_PASSWORD` is configured.
  - Enforced OWASP `scrypt` (`N=16384, r=8, p=1`) password hashing & timing-safe verification (`hashPasswordScrypt`, `verifyPasswordScrypt`).
  - Added optional RFC 6238 Base32 TOTP 6-digit MFA verification (`verifyTotpCode`, `isAdminMfaConfigured`) controlled via `ADMIN_TOTP_SECRET`.
  - Bound session tokens (`mm_admin_session`) to `jti`, `role: "admin"`, credential `ver`, and `12h` expiry; stores persistent revocations in PostgreSQL `revoked_tokens` AND in-process `globalThis.__mmRevokedJtis` cache.
  - Hardened `isTokenRevoked()` to fail **closed** (`return true`) on transient PostgreSQL errors instead of allowing revoked tokens through.
- **`src/lib/server/rate-limit.ts`**:
  - Backed rate limiting with PostgreSQL `rate_limits` + in-memory fallback (`consumeRateLimit`, `isLoginLocked`, `recordFailedLoginAttempt`, `clearFailedLoginAttempts`).
  - Added `scopeByIp?: boolean` to enforce both **per-IP** (`auth-fail`, locks at `#6`) and **cross-IP account-wide** (`auth-fail-acct`, locks at `#17`) brute-force cool-downs (`15m`, `HTTP 429` + `Retry-After`).
- **`src/app/admin-login/page.tsx` & `src/lib/malamahanadu-store.ts`**:
  - Eliminated `localStorage["adminToken"]` completely; UI admin state syncs strictly from `HttpOnly` server session verification (`/api/bootstrap`, `/api/auth/session`).
- **`scripts/setup-admin-secrets.mjs` & `README.md`**:
  - Added CLI generator outputting `scrypt` password hashes, 256-bit `SESSION_SECRET`, and optional Base32 `ADMIN_TOTP_SECRET`; scrubbed default credentials from docs.

---

## 2. Edge Proxy, Trusted IP Extraction, & CSRF
- **`src/proxy.ts`**:
  - Enforces **fail-closed** `verifyProxyAdminCookie()` requiring configured `SESSION_SECRET >= 16` chars before trusting `/admin/*` cookies (`307` -> `/admin-login`).
  - Prioritizes platform-verified IP headers (`x-vercel-forwarded-for` -> `cf-connecting-ip` -> `x-real-ip` -> `x-forwarded-for`) in `extractClientIp()` (and matched in `src/lib/server/security-log.ts`).
  - Expanded `SENSITIVE_PATH_PATTERNS` to return `404` (`noindex, nofollow`) for `.env*`, `.git*`, `SECURITY*.md`, `VULNERABILITIES_REPORT.md`, `ANTI_CLONING_REPORT.md`, `AGENTS.md`, `README.md`, `Dockerfile*`, `eslint.config.*`, `tsconfig*.json`, `/backups/`, `/.vercel/`, `/data/`, `/scripts/`, `*.sql`, `*.map`.
  - Blocks known vulnerability scanners and bulk copiers (`HTTrack`, `WebCopier`, `Scrapy`, `sqlmap`, `nikto`, etc.) with `403`, blocks cross-site media hotlinking (`403`), enforces dual sliding burst budgets (`300/10s` pages, `60/10s` APIs), and sets HTTPS-only HSTS.
- **`src/lib/server/http.ts`**:
  - Implemented `requireSameOrigin(request)` inside `requireAdmin()` and public mutation endpoints (`/api/auth/login`, `/api/poll`, `/api/stats/visit`, `/api/track`) blocking cross-origin writes (`403`).
  - Enforced strict UTF-8 byte limits in `parseJsonBody(request, maxBytes)` (`413`) and `private, no-store, max-age=0` response headers.

---

## 3. PostgreSQL, Cloudinary, APIs, & Frontend Sink Hardening
- **`src/lib/server/db.ts`**:
  - Replaced SQLite completely with SSL/TLS PostgreSQL (`pg`, `sslmode=require`), initializing `members`, `donations`, `complaints`, `gallery_items`, `poll_options`, `site_metrics`, `sequences`, `site_content`, `revoked_tokens`, `security_events`, `rate_limits`, and `app_metadata`.
  - Eliminated table identifier template interpolation in `getRowCount()` via typed constant SQL lookup map `ROW_COUNT_SQL`.
- **`src/lib/server/repositories.ts` & `src/app/api/members/route.ts`**:
  - Uses parameterized PostgreSQL queries throughout and moved active Aadhaar duplication checks inside `createMember()`'s advisory-locked transaction (`withTransaction` / `allocateNextSequence`), raising `DuplicateAadhaarError` mapped to non-enumerable HTTP `409`.
- **`src/lib/server/cloudinary.ts` & `src/app/api/upload/*`**:
  - Updated `isRealSecretValue()` to reject masked asterisk strings (`^\*+$`); enforced admin-only upload auth, `4 MB` buffer validation, magic-byte signature verification, canonical path containment, cross-site hotlink rejection (`403`), and `Content-Security-Policy: default-src 'none'; sandbox`.
- **`src/components/sites/malamahanadu/SeoStructuredData.tsx` & `MembershipIdCard.tsx`**:
  - Added `safeSerializeJsonLd()` escaping `<`, `>`, `&`, `\u2028`, `\u2029` inside `<script type="application/ld+json">`.
  - Replaced `QRCode.toString(..., { type: "svg" })` + `dangerouslySetInnerHTML` with `QRCode.toDataURL(...)` rendered via `<img>`.
- **`next.config.ts` & `src/app/**`**:
  - Configured `poweredByHeader: false`, `productionBrowserSourceMaps: false`, `compiler.removeConsole`, global CSP + defense-in-depth headers, AI scraper `Disallow` directives in `robots.ts`, ownership metadata in `layout.tsx`, and `/page-sitemap.xml` mirroring `/sitemap.xml`.
- **`scripts/backup-postgres.mjs`**:
  - Created verified PostgreSQL JSON snapshot backup script writing `0o600` files in `backups/` (gitignored).
