# Vulnerabilities Report — Mala Mahanadu Portal

> [!IMPORTANT]
> **Zero Actual Secrets Exposed:** Per strict security controls, no passwords, hashes, `DATABASE_URL` credentials, `CLOUDINARY_API_SECRET`, `SESSION_SECRET`, or recovery code strings are printed anywhere in this document.

---

## Vulnerability Register (`V-01` – `V-19`)

### V-01: Compromised Secrets Requiring Rotation (Git Commit `c8fae34` DB URI & Setup Prompt Cloudinary Secret)
- **Severity:** **Critical**
- **Affected Files / Systems:** Git history commit `c8fae34` (`.env.example`), historical `auth.ts`/`README.md` defaults, live `DATABASE_URL` & `CLOUDINARY_API_SECRET`
- **Root Cause:** Commit `c8fae34` committed a live `DATABASE_URL` URI in `.env.example` (subsequently cleaned in later commits, but still present in Git object history), and initial Cloudinary API credentials were pasted during interactive provisioning.
- **Security Impact:** Anyone inspecting historical repository commits on GitHub or setup transcripts could obtain unauthorized PostgreSQL or Cloudinary access until rotated.
- **Implemented Fix:** Removed all secrets from current `HEAD`, `.env.example`, `src/`, and `.next/static/`; added `isRealSecretValue()` rejecting masked placeholder strings (`^\*+$`) in `src/lib/server/cloudinary.ts`; enforced fail-closed auth & proxy verification.
- **Testing Evidence:** Scanned all `144` commits via `git log -p` (`c8fae34` `.env.example` flagged explicitly for DB rotation) and audited `60` `.next/static/` assets (`39` JS chunks -> `0` credential leaks).
- **Current Status:** **Fixed in Current Code — MANDATORY MANUAL ROTATION REQUIRED:** Rotate PostgreSQL role password on `db.prisma.io`, rotate & revoke old `CLOUDINARY_API_SECRET` in Cloudinary Console (`mxfoboyl`), generate fresh admin/MFA secrets, and update Vercel Env Vars (optionally rewrite git history with BFG/git-filter-repo).

---

### V-02: Missing Brute-Force Rate Limiting, Distributed Account Lockout, & Single-Use 2FA Recovery Codes
- **Severity:** **Critical**
- **Affected Files / Endpoints:** `src/lib/server/auth.ts`, `src/lib/server/rate-limit.ts`, `src/app/api/auth/login/route.ts`, `src/app/admin-login/page.tsx`, `scripts/setup-admin-secrets.mjs`
- **Root Cause:** Early login flows lacked rate limiting, cross-IP account-wide throttling, and backup recovery codes for TOTP 2FA lockouts.
- **Security Impact:** Automated online credential stuffing across rotating IPs or loss of authenticator device could either compromise or permanently lock out admin access.
- **Implemented Fix:** Implemented dual PostgreSQL (`rate_limits`) + in-memory per-IP (`#6` -> `429`) and distributed cross-IP global account lockout (`auth-fail-acct`, `#17` -> `429`), RFC 6238 TOTP MFA (`ADMIN_TOTP_SECRET`), and cryptographic single-use recovery codes (`ADMIN_RECOVERY_CODES_HASHES`) burned atomically inside `withTransaction` (`pg_advisory_xact_lock(23772002)`) with `AUTH_MFA_RECOVERY_USED` logging.
- **Testing Evidence:** Staging `T_AUTH` verified `missingOtp -> 401 (mfaRequired: true)`, TOTP login `200`, recovery code 1st use `200`, replay of burned recovery code `401`, per-IP lockout `[401x5, 429]`, and cross-IP 18-IP distributed lockout `[401x16, 429, 429]`. Browser QA verified `/admin-login` UI recovery code login (`200` -> `/admin/dashboard`).
- **Current Status:** **Verified Fixed in Code** (set generated `ADMIN_TOTP_SECRET` + `ADMIN_RECOVERY_CODES_HASHES` in Vercel Production env vars).

---

### V-03: Proxy Cookie Verification Fallback & Spoofable `X-Forwarded-For` IP Ordering
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/proxy.ts` (`verifyProxyAdminCookie`, `extractClientIp`), `src/lib/server/security-log.ts` (`getClientIp`)
- **Root Cause:** Untrusted `x-forwarded-for` was prioritized before platform-verified `x-vercel-forwarded-for` / `cf-connecting-ip`, allowing spoofed rate-limit evasion; proxy needed explicit fail-closed `SESSION_SECRET >= 16` check.
- **Security Impact:** Attackers could forge `X-Forwarded-For` headers to bypass IP rate limits.
- **Implemented Fix:** Enforced strict fail-closed `envSecret.length >= 16` in `verifyProxyAdminCookie` and prioritized `x-vercel-forwarded-for` -> `cf-connecting-ip` -> `x-real-ip` -> `x-forwarded-for` in both `src/proxy.ts` and `security-log.ts`.
- **Testing Evidence:** Staging `T_AUTH` & `T_SEC_SEO` verified `x-vercel-forwarded-for` bucketing for both login lockout (`#6`) and API burst (`60` allowed / `10` throttled `429`).
- **Current Status:** **Verified Fixed**.

---

### V-04: Global CSP Overwriting Strict Upload Sandbox Policy (`default-src 'none'; sandbox`)
- **Severity:** **High**
- **Affected Files / Endpoints:** `next.config.ts`, `src/app/api/uploads/[filename]/route.ts`
- **Root Cause:** `next.config.ts` matched `source: "/(.*)"` with `Content-Security-Policy: ... script-src 'self' 'unsafe-inline' ...`, overriding the route handler's strict `Content-Security-Policy: default-src 'none'; sandbox` header on uploaded files.
- **Security Impact:** Any served user/admin upload under `/api/uploads/[filename]` received a looser CSP policy rather than strict zero-script sandboxing.
- **Implemented Fix:** Narrowed `next.config.ts` full-CSP header source to `"/((?!api/uploads/).*)"` while retaining all non-CSP defense headers (`X-Content-Type-Options`, `X-Frame-Options`, `CORP`, etc.) on `/api/uploads/:path*`.
- **Testing Evidence:** Re-tested `GET /api/uploads/mm-...` in staging `task-6617`: confirmed response header is strictly `content-security-policy: default-src 'none'; sandbox`.
- **Current Status:** **Verified Fixed**.

---

### V-05: Missing Authorized Cloudinary Deletion & Private Upload Signed URL Verification
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/lib/server/cloudinary.ts`, `src/app/api/upload/route.ts`, `src/app/api/gallery/[id]/route.ts`, `src/app/api/uploads/[filename]/route.ts`
- **Root Cause:** Cloudinary lacked server-side admin-gated deletion (`destroyCloudinaryAsset`), leaving deleted gallery uploads orphaned upstream; fallback `/api/uploads/[filename]` lacked signed URL expiration/signature verification for private resources.
- **Security Impact:** Deleted admin media remained live on CDN; private/sensitive uploaded filenames lacked timed HMAC authorization checks.
- **Implemented Fix:** Added `DELETE /api/upload` (`requireAdmin()` + strict `malamahanadu/admin-(images|videos)/` prefix guard), hooked exclusive admin-asset cleanup into `DELETE /api/gallery/[id]`, and added HMAC-SHA256 `verifySignedAssetSignature()` enforcement (`401` unless valid `?exp=&sig=` or admin session) on private `priv-*` upload assets.
- **Testing Evidence:** Staging `T_CMS_MEDIA` confirmed `DELETE /api/upload` unauth -> `401`, protected brand prefix `malamahanadu/brand/logo` -> `400`, unsigned `priv-secret.png` -> `401`, signed valid `?exp=&sig=` -> `200` (`Cache-Control: private, no-store, max-age=0`).
- **Current Status:** **Verified Fixed**.

---

### V-06: Donation UTR / Transaction Replay & Rapid Duplicate Payment Submissions
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/app/api/donations/route.ts`, `src/lib/server/repositories.ts` (`createDonation`, `DuplicateDonationError`), `src/lib/server/db.ts`
- **Root Cause:** Public `POST /api/donations` allowed replaying identical UTR/transaction references and rapid identical donation submissions, inflating donation records.
- **Security Impact:** Repeated payment-reference submissions could clutter admin verification queues and cause double-counting of manual pledges.
- **Implemented Fix:** Added `extractDonationTransactionRef()` + PostgreSQL transactional replay detection inside `withTransaction` rejecting reused UTR references and identical `(phone, amount, paymentMethod, notes)` replays within `10m` with HTTP `409`; server unconditionally forces `status = 'pending'`.
- **Testing Evidence:** Staging `T_DON` confirmed negative amount -> `400`, mass-assignment `status: "verified"` ignored (`forcedPendingAgainstMassAssign: true`), reused UTR -> `409`, rapid duplicate submission -> `409`. *(Automated gateway webhook signature checks N/A because portal collects manual UPI/bank pledges pending admin confirmation.)*
- **Current Status:** **Verified Fixed**.

---

### V-07: Concurrent Duplicate Aadhaar Registration Race & Unprotected Admin/Health Telemetry
- **Severity:** **Medium / High**
- **Affected Files / Endpoints:** `src/lib/server/repositories.ts` (`createMember`, `DuplicateAadhaarError`), `src/app/api/members/route.ts`, `src/app/api/stats/route.ts`, `src/app/api/health/route.ts`
- **Root Cause:** Concurrent `POST /api/members` calls could race past pre-transaction Aadhaar checks; earlier `/api/stats` & `/api/health` leaked internal runtime/count details.
- **Security Impact:** Simultaneous requests with one Aadhaar could create duplicate active Member IDs; public endpoints leaked server info.
- **Implemented Fix:** Moved active Aadhaar duplicate lookup inside `createMember()`'s PostgreSQL advisory-locked transaction (`409` non-enumerable response) and locked `/api/stats` & `/api/health` details behind `requireAdmin()`.
- **Testing Evidence:** Staging `T_MEM` fired concurrent `Promise.all` registrations with identical Aadhaar and verified exact outcome `[201, 409]`, plus non-enumerable `409` (`dupLeaksMemberId: false`).
- **Current Status:** **Verified Fixed**.

---

### V-08: Transient PostgreSQL Idle Socket Drops (`ECONNRESET`) & Token Revocation Fail-Open Risk
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/lib/server/db.ts` (`queryFast`, `withTransaction`), `src/lib/server/auth.ts` (`isTokenRevoked`)
- **Root Cause:** Idle pooled TCP sockets to remote Prisma Postgres occasionally reset (`ECONNRESET`) without pool `error` listeners, keepalive, or 1-time retry; `isTokenRevoked()` previously risked failing open on transient query errors.
- **Security Impact:** Uncaught idle resets surfaced HTTP 500 errors during auth/write operations, and transient errors on revocation could allow revoked tokens.
- **Implemented Fix:** Added TCP `keepAlive`, `pool.on("error")`, single-retry `isTransientConnectionError()` in `queryFast` & `withTransaction`, process `revokedJtiFallback` Set, and fail-closed `isTokenRevoked()` returning `true` on DB error.
- **Testing Evidence:** Post-fix staging suites ran `70` concurrent hits + full sequential CRUD with `0` `ECONNRESET` failures (`T_AUTH`, `T_MEM`, `T_DON`, `T_CMP` all HTTP `200`/`201`/`401`/`409`).
- **Current Status:** **Verified Fixed**.

---

### V-09: XSS Sinks (JSON-LD & SVG `dangerouslySetInnerHTML`), SSRF IP Hosts, & Unblocked Docs Probes
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `SeoStructuredData.tsx`, `MembershipIdCard.tsx`, `src/lib/server/validators.ts`, `src/proxy.ts`
- **Root Cause:** Raw `JSON.stringify` in JSON-LD script tags lacked `<`/`>`/`&` escaping; `MembershipIdCard` used `dangerouslySetInnerHTML` SVG injection; `isSafePortalUrl` permitted loopback/private IPs (`127.0.0.1`, `169.254.169.254`); `proxy.ts` did not explicitly list `PERFORMANCE_REPORT.md` / `API_TEST_RESULTS.md` / `PRODUCTION_READINESS.md`.
- **Security Impact:** XSS injection sink patterns, internal SSRF URL targets in uploads/CMS links, and potential probing of internal audit markdown names.
- **Implemented Fix:** Added `safeSerializeJsonLd()` escaping, switched QR code rendering to PNG Data URL `<img />`, blocked RFC1918/loopback/metadata hosts in `isPrivateOrLoopbackHost()`, and expanded `SENSITIVE_PATH_PATTERNS` to `404` all 6 audit reports + configs + `.env*` + `.git*`.
- **Testing Evidence:** Staging `T_MEM` (`127.0.0.1` -> `400`), `T_CMS_MEDIA` (`<script>` + `169.254.169.254` -> `400`), `T_SEC_SEO` (`13/13` sensitive probes -> `404`), and Chromium QR check (`data:image/png;base64` at `112x112px`, `0` CSP errors).
- **Current Status:** **Verified Fixed**.

---

### V-10: Empty-State Client Rendering Defects & Unbounded Admin Modal Height
- **Severity:** **Low**
- **Affected Files / Endpoints:** `src/components/sites/malamahanadu/HomePortal.tsx`, `src/lib/malamahanadu-store.ts`, `src/app/admin/gallery/page.tsx`
- **Root Cause:** Clearing `keyLeaders` risked dereferencing `activeLeader.image`; clearing the poll showed a `LIVE` badge next to the empty-poll message; client `30s` sessionStorage freshness cache delayed reflecting admin CMS/Poll deletions on immediate navigation.
- **Security Impact / QA Impact:** Broken admin-managed empty states & stale admin view feedback.
- **Implemented Fix:** Guarded `activeLeader` cleanly with empty-state markup, fixed `isPollOpen = livePollConfig.options.length > 0 ? livePollConfig.active : false`, invalidated `BOOTSTRAP_FRESH_KEY` upon admin CMS/Gallery/Poll mutations, and made Admin Gallery modal scrollable (`max-h-[92vh] overflow-y-auto`).
- **Testing Evidence:** Verified empty poll on staging `/` via Chromium (`0` radio inputs, no `LIVE` badge, clean placeholder message) and verified `npm run check` (`0` errors).
- **Current Status:** **Verified Fixed**.
