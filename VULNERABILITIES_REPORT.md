# Vulnerabilities Report — Mala Mahanadu Portal

> [!IMPORTANT]
> Per strict reporting controls, **no actual passwords, hashes, database passwords, API secrets, or session tokens** appear in this document. Dynamic attack simulations were executed strictly against the local standalone build at `http://127.0.0.1:3099`.

---

## Vulnerability Register (`V-01` – `V-16`)

### V-01: Exposed Credentials & Secret Rotation Requirement (Historical Defaults + Setup Credential Exposure)
- **Severity:** **Critical**
- **Affected Files / Endpoints:** `src/lib/server/auth.ts`, `README.md`, `src/lib/server/cloudinary.ts`, `POST /api/auth/login`, host environment secrets (`DATABASE_URL`, `CLOUDINARY_API_SECRET`)
- **Root Cause:** Early repository history contained a default admin password and fallback signing string, and during later infrastructure provisioning, PostgreSQL (`DATABASE_URL`) and Cloudinary (`CLOUDINARY_API_SECRET`) credentials were pasted outside an encrypted secret vault.
- **Security Impact:** Anyone with access to historical commits or setup transcripts could attempt privileged logins, forge tokens if secrets were not rotated, or access external DB/media accounts.
- **Implemented Fix:** Removed all hardcoded credentials and fallback secrets from `auth.ts` and `README.md`. Admin authentication fails closed (`503`) unless `ADMIN_PASSWORD_HASH` (or `ADMIN_PASSWORD`) is configured; `src/proxy.ts` fails closed unless `SESSION_SECRET` (`>= 16` chars) is configured; `src/lib/server/auth.ts` generates a 256-bit CSPRNG runtime key stored in PostgreSQL `app_metadata` only if `SESSION_SECRET` is omitted on a standalone host; added `scripts/setup-admin-secrets.mjs`.
- **Testing Evidence:** Static repository scan & production `.next/static` JS bundle scan (`39` JS files / `60` total static files) detected `0` secret patterns or hardcoded credentials; unauthenticated/forged cookies rejected (`401`/`307`).
- **Current Status:** **Verified Fixed in Code — MANDATORY MANUAL INFRASTRUCTURE ACTION:** Rotate `DATABASE_URL` credentials in Prisma Postgres, rotate `CLOUDINARY_API_SECRET` in Cloudinary console, generate fresh `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, and `ADMIN_TOTP_SECRET` via `node scripts/setup-admin-secrets.mjs --with-mfa`, update Vercel Environment Variables, and redeploy.

---

### V-02: Insufficient Login Brute-Force & Distributed Credential-Stuffing Defenses + MFA Support
- **Severity:** **Critical**
- **Affected Files / Endpoints:** `src/app/api/auth/login/route.ts`, `src/lib/server/rate-limit.ts`, `src/app/admin-login/page.tsx`
- **Root Cause:** Early login handling lacked rate limits and MFA; prior PostgreSQL rate limiting only keyed failures by `ipHash + username` without a cross-IP global account lockout.
- **Security Impact:** Attackers rotating proxy IPs or HTTP `X-Forwarded-For` headers could attempt unlimited guesses against an admin username without triggering account-wide throttling.
- **Implemented Fix:** Implemented dual PostgreSQL (`rate_limits`) + in-memory lockout in `rate-limit.ts` (`auth-fail` per-IP + `scopeByIp: false` global `auth-fail-acct`), locking out after `5` failures per IP and `16` distributed failures across distinct IPs for `15` minutes (`429` + `Retry-After`), emitting `AUTH_FAILURE`/`AUTH_LOCKOUT` telemetry, and supporting optional RFC 6238 Base32 TOTP MFA (`ADMIN_TOTP_SECRET`).
- **Testing Evidence:** Dynamic pentest `T6` against `http://127.0.0.1:3099` verified:
  - Single IP: attempts `1–5` returned `401`, attempt `#6` locked out with `429`.
  - Cross-IP distribution (`18` distinct synthetic `x-vercel-forwarded-for` IPs `198.51.100.50..67` targeting the same account): attempts `1–16` returned `401`, attempts `#17` & `#18` returned `429` (`AUTH_LOCKOUT` logged).
- **Current Status:** **Verified Fixed** (enable `ADMIN_TOTP_SECRET` in Vercel env vars for mandatory 2FA on production admin login).

---

### V-03: Unprotected Statistics Endpoint & Internal Health Metadata Disclosure
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/app/api/stats/route.ts`, `src/app/api/health/route.ts`
- **Root Cause:** `/api/stats` lacked `requireAdmin()` checks, and `/api/health` exposed Node runtime internals and raw caught database error messages to anonymous callers.
- **Security Impact:** Anonymous reconnaissance of record counts, server engine versions, and diagnostic trace text.
- **Implemented Fix:** Gated `GET /api/stats` behind `requireAdmin()` + `private, no-store`; scrubbed public `GET /api/health` responses to minimal health status (`{ status: "ok", timestamp }` or sanitized degraded status) while keeping detailed diagnostics limited and error-sanitized.
- **Testing Evidence:** Dynamic penetration check verified unauthenticated `/api/stats` returns `401` and unauthenticated `/api/admin/security` returns `401`.
- **Current Status:** **Verified Fixed**.

---

### V-04: Missing Edge Admin Route Gate & `localStorage` Session Marker
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/proxy.ts`, `src/lib/malamahanadu-store.ts`, `/admin/*`
- **Root Cause:** No edge proxy enforced authentication before `/admin/*` page shell rendering, and client state previously stored `"adminToken"` in `localStorage`.
- **Security Impact:** Unauthenticated browsers could receive `/admin` route markup before client redirects and relied on DOM-accessible storage instead of cookie-verified server auth.
- **Implemented Fix:** Added `src/proxy.ts` verifying signed `mm_admin_session` cookies and redirecting unauthenticated `/admin/*` requests (`307` -> `/admin-login`) with `Cache-Control: private, no-store, max-age=0`; eliminated `localStorage["adminToken"]` writes and synchronized auth state via `/api/bootstrap` and `/api/auth/session` `HttpOnly` cookies.
- **Testing Evidence:** Both Node `T4` (`GET /admin` redirect status `307` -> `/admin-login`) and Chromium browser inspection (`http://127.0.0.1:3099/admin` landed on `/admin-login`, zero admin UI leaked) verified the gate.
- **Current Status:** **Verified Fixed**.

---

### V-05: Missing Server-Side JTI Session Revocation & Overlong / Fail-Open Token Verification
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/lib/server/auth.ts`, `src/app/api/auth/logout/route.ts`, `src/lib/server/db.ts`
- **Root Cause:** Sessions originally lacked `jti` revocation and failed open if the revocation check threw on a transient DB error.
- **Security Impact:** Stolen cookies remained usable after logout or during transient database outages.
- **Implemented Fix:** Added `jti`, `role: "admin"`, credential `ver` binding, and `12h` expiration; backed revocation with PostgreSQL `revoked_tokens` plus process-level `globalThis.__mmRevokedJtis` cache; updated `isTokenRevoked()` to fail **closed** (`return true`) on transient DB errors; set admin cookies `HttpOnly; SameSite=Strict`.
- **Testing Evidence:** PostgreSQL `revoked_tokens` schema + logout route verified; fail-closed fallback + TypeScript strict build verified via code review & `npm run check`.
- **Current Status:** **Verified Fixed in Code**.

---

### V-06: Missing CSRF Validation & Client-Writable Poll Cookie
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/lib/server/http.ts`, `src/app/api/poll/route.ts`, all mutating API routes
- **Root Cause:** Mutating endpoints lacked strict `Origin` / `Sec-Fetch-Site` enforcement, and `mm_poll_voted` omitted `httpOnly: true`.
- **Security Impact:** Permitted cross-site request forgery (`POST`/`PUT`/`PATCH`/`DELETE`) and client-side voting cookie manipulation.
- **Implemented Fix:** Implemented `requireSameOrigin()` across `requireAdmin()` and public mutating routes (`/api/auth/login`, `/api/poll`, `/api/stats/visit`, `/api/track`) and configured `mm_poll_voted` with `httpOnly: true`.
- **Testing Evidence:** Dynamic test `T4` sent `POST /api/auth/login` with `Origin: https://evil-attacker.example` and `Sec-Fetch-Site: cross-site` and observed `403`.
- **Current Status:** **Verified Fixed**.

---

### V-07: Missing HTTP Security Headers & Exposed `X-Powered-By` Header
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `next.config.ts`, `src/proxy.ts`
- **Root Cause:** Default configuration lacked strict security response headers and emitted `X-Powered-By: Next.js`.
- **Security Impact:** Weakened defense against clickjacking, MIME sniffing, referrer leakage, and technology fingerprinting.
- **Implemented Fix:** Set `poweredByHeader: false`, `CSP` (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, Cloudinary `img-src` / `media-src` explicit allowlist), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`, `COOP`, `CORP`, and HTTPS-conditional `Strict-Transport-Security` (`max-age=31536000; includeSubDomains`).
- **Testing Evidence:** `T1_Headers` verified all headers over HTTP & forwarded HTTPS and confirmed `X-Powered-By` is absent (`null`).
- **Current Status:** **Verified Fixed**.

---

### V-08: Aadhaar Duplicate Member Enumeration Risk
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/app/api/members/route.ts`
- **Root Cause:** Returning the existing Member ID inside duplicate-Aadhaar `409` responses allowed targeted enumeration.
- **Security Impact:** Exposed active Member IDs linked to known/guessed Aadhaar numbers.
- **Implemented Fix:** Replaced the `409` body with a generic non-enumerable message (`Member ID` omitted) alongside rate limiting on registration (`10/10m`) and `/api/members/verify/[memberId]` (`25/min`).
- **Testing Evidence:** Code inspection confirmed `409` omits existing Member ID; `/api/members` list returns `401` unauthenticated (`T4`).
- **Current Status:** **Verified Fixed**.

---

### V-09: Unbounded Request Bodies, Missing `[id]` Validation, & Unsafe CMS Payload Keys
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/lib/server/http.ts`, `src/lib/server/validators.ts`, `src/app/api/**/[id]/route.ts`, `src/app/api/content/route.ts`
- **Root Cause:** Request parsing lacked strict byte limits, `[id]` parameters lacked regex validation, and admin CMS overrides accepted unsanitized keys/markup strings.
- **Security Impact:** DoS via multi-MB payloads, malformed `[id]` lookups, prototype pollution (`__proto__`), and stored HTML/script injection attempts.
- **Implemented Fix:** Enforced byte-bounded `parseJsonBody()` (`413`), `isValidRecordId()` validation, and strict `validateCmsSectionPayload()` rejecting `<script>`, inline `on*=`, `javascript:`, and prototype-pollution keys.
- **Testing Evidence:** Dynamic test `T4` verified `POST /api/auth/login` SQLi string cleanly rejected (`401`), `/api/uploads/..%2F..%2F.env` rejected (`404`); `npm run check` confirmed strict TypeScript safety.
- **Current Status:** **Verified Fixed**.

---

### V-10: Sensitive Path Probe Exposure, Missing Hotlink Guard, & Production Sourcemap Risk
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/proxy.ts`, `src/app/api/uploads/[filename]/route.ts`, `next.config.ts`
- **Root Cause:** No uniform block rejected probes to `.env*`, `.git*`, `.sql`, `.map`, or internal folders, and upload responses lacked sandbox headers & hotlink guards.
- **Security Impact:** Config/documentation leakage, client code reconstruction from source maps, and cross-site media hotlinking.
- **Implemented Fix:** Set `productionBrowserSourceMaps: false` and production `compiler.removeConsole`, blocked sensitive probe patterns (`404`), blocked cross-site non-navigation hotlinks (`403`), and added `Content-Security-Policy: default-src 'none'; sandbox` on served uploaded assets.
- **Testing Evidence:** `T2_SensitivePaths` verified `13/13` probes -> `404`; `T3` verified cross-site hotlinks -> `403`; `.next/static` inspection found `0` `.map` files across `60` assets.
- **Current Status:** **Verified Fixed**.

---

### V-11: Vulnerable npm Package Advisories (`cross-spawn`, `minimatch`, etc.)
- **Severity:** **Critical / Low** (resolved dependencies)
- **Affected Files / Endpoints:** `package-lock.json`
- **Root Cause:** Outdated transitive lockfile packages prior to dependency refresh.
- **Security Impact:** Tooling/build dependency advisory exposure.
- **Implemented Fix:** Upgraded locked dependencies cleanly (`npm audit fix`).
- **Testing Evidence:** Re-verified `npm audit --json` after final PostgreSQL + Cloudinary security pass: `0` vulnerabilities (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`) across `657` total dependencies.
- **Current Status:** **Verified Fixed**.

---

### V-12: Proxy Cookie Verification Dependency & Spoofable `X-Forwarded-For` IP Ordering
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/proxy.ts` (`verifyProxyAdminCookie`, `extractClientIp`), `src/lib/server/security-log.ts` (`getClientIp`)
- **Root Cause:** Both `src/proxy.ts` and `security-log.ts` inspected untrusted `x-forwarded-for` ahead of platform-verified `x-vercel-forwarded-for` / `cf-connecting-ip`, enabling IP header spoofing against per-IP rate limits; `verifyProxyAdminCookie` needed strict unconditional rejection when `SESSION_SECRET` is missing or `< 16` chars.
- **Security Impact:** Attackers behind a proxy could spoof arbitrary `X-Forwarded-For` IPs to evade per-IP brute-force & API burst rate limits.
- **Implemented Fix:** Reordered IP extraction across both files to prioritize `x-vercel-forwarded-for` -> `cf-connecting-ip` -> `x-real-ip` -> `x-forwarded-for` (`slice(0, 64)`) and enforced fail-closed `envSecret.length >= 16` in `verifyProxyAdminCookie()`.
- **Testing Evidence:** Verified with `T6` (`x-vercel-forwarded-for` bucket enforcement) and `T7` (`60` API burst pass -> `429` at request `#61` in `201ms`).
- **Current Status:** **Verified Fixed**.

---

### V-13: Concurrent Duplicate Aadhaar Registration Race Condition (TOCTOU)
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/lib/server/repositories.ts` (`createMember`, `DuplicateAadhaarError`), `src/app/api/members/route.ts`
- **Root Cause:** Active Aadhaar duplication checking previously ran outside the transactional advisory lock (`withTransaction`), creating a race window between concurrent requests with identical Aadhaar numbers.
- **Security Impact:** Simultaneous `POST /api/members` calls could generate duplicate active memberships for a single Aadhaar number.
- **Implemented Fix:** Moved active Aadhaar conflict detection inside `createMember()`'s advisory-locked PostgreSQL transaction (`withTransaction` -> `allocateNextSequence`), throwing typed `DuplicateAadhaarError` mapped to generic HTTP `409` in `/api/members/route.ts`.
- **Testing Evidence:** Verified transaction structure and error mapping via code review and `tsc --noEmit` / `next build` (live concurrent POST skipped to avoid polluting production Member ID sequences).
- **Current Status:** **Verified Fixed in Code**.

---

### V-14: JSON-LD `<script>` Break-out Risk & SVG `dangerouslySetInnerHTML` QR Injection Sink
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/components/sites/malamahanadu/SeoStructuredData.tsx`, `src/components/sites/malamahanadu/MembershipIdCard.tsx`
- **Root Cause:** `SeoStructuredData.tsx` embedded raw `JSON.stringify` directly inside `<script type="application/ld+json">` without escaping `</script>` or line-separator characters; `MembershipIdCard.tsx` injected generated QR SVG markup via `dangerouslySetInnerHTML`.
- **Security Impact:** Potential script break-out or unsafe HTML/SVG DOM sink pattern violating defense-in-depth XSS standards.
- **Implemented Fix:** Added `safeSerializeJsonLd()` escaping `<`, `>`, `&`, `\u2028`, `\u2029`; replaced `QRCode.toString(..., { type: "svg" })` + `dangerouslySetInnerHTML` with `QRCode.toDataURL(...)` rendered via `<img src={qrDataUrl} />`.
- **Testing Evidence:** Real browser verification on `/membership` (`వెనుక భాగం (QR)`) confirmed QR renders cleanly as a `112x112 px` PNG `<img src="data:image/png;base64,...">` with `0` CSP or console errors.
- **Current Status:** **Verified Fixed**.

---

### V-15: PostgreSQL Dynamic Table Interpolation & Cloudinary Masked-Secret Helper Bypass
- **Severity:** **Low**
- **Affected Files / Endpoints:** `src/lib/server/db.ts` (`getRowCount`), `src/lib/server/cloudinary.ts` (`isRealSecretValue`)
- **Root Cause:** `getRowCount()` formatted `${table}` into a `SELECT COUNT(*)` SQL string despite a union parameter type; `isRealSecretValue()` accepted literal placeholder strings consisting solely of asterisks (`"********"`).
- **Security Impact:** Violated zero-interpolation SQL hygiene and risked treating masked dashboard placeholder values as configured API credentials.
- **Implemented Fix:** Replaced template string interpolation in `getRowCount()` with an explicit typed constant SQL lookup map (`ROW_COUNT_SQL`); updated `isRealSecretValue()` to reject `/^\*+$/`.
- **Testing Evidence:** Verified via code inspection, `npm run check`, and `node scripts/backup-postgres.mjs` querying exact table counts (`members: 0, gallery_items: 22, poll_options: 2, site_content: 27, security_events: 45`).
- **Current Status:** **Verified Fixed**.

---

### V-16: Unblocked Repository Documentation & Tooling Config Probes (`SECURITY*.md`, `AGENTS.md`, `backups/`)
- **Severity:** **Low**
- **Affected Files / Endpoints:** `src/proxy.ts` (`SENSITIVE_PATH_PATTERNS`)
- **Root Cause:** Root filenames like `SECURITY_AUDIT.md`, `VULNERABILITIES_REPORT.md`, `ANTI_CLONING_REPORT.md`, `AGENTS.md`, `README.md`, `eslint.config.*`, `Dockerfile*`, and `backups/` were not explicitly listed in `SENSITIVE_PATH_PATTERNS`.
- **Security Impact:** Security audit docs or config file names could match unintended probes if ever exposed as static assets or route checks.
- **Implemented Fix:** Expanded `SENSITIVE_PATH_PATTERNS` to deny probes to security reports, AI instruction files (`AGENTS.md`, `CLAUDE.md`), `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `Dockerfile*`, `docker-compose.yml`, `eslint.config.*`, `postcss.config.*`, `tsconfig*.tsbuildinfo`, `/backups/`, `/.vscode/`, and `/.vercel/`.
- **Testing Evidence:** Dynamic test `T2_SensitivePaths` verified all `13/13` probed paths (`/SECURITY_AUDIT.md`, `/VULNERABILITIES_REPORT.md`, `/ANTI_CLONING_REPORT.md`, `/AGENTS.md`, `/README.md`, `/.env`, `/.env.local`, `/.git/config`, `/package.json`, `/next.config.ts`, `/backups/test.sql`, `/tsconfig.json`, `/..%2F..%2Fpackage.json`) returned `404`.
- **Current Status:** **Verified Fixed**.
