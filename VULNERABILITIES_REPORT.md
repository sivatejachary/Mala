# Vulnerabilities Report — Mala Mahanadu Portal

> [!IMPORTANT]
> Per security reporting rules, **no actual credential values, passwords, secret strings, or hashes** appear in this document. All dynamic attack tests were conducted strictly against `http://127.0.0.1:3099`.

---

## Vulnerability Register

### V-01: Hardcoded Default Admin Password & Fallback Session Signing Secret
- **Severity:** **Critical**
- **Affected Files / Endpoints:** `src/lib/server/auth.ts`, `README.md`, `POST /api/auth/login`
- **Root Cause:** Previously, `auth.ts` fell back to a static default admin password string and a hardcoded fallback HMAC signing key when environment variables were absent, and `README.md` documented that default credential in plain text.
- **Security Impact:** Any attacker reading the public GitHub repository could sign in to the live admin portal and forge arbitrary admin session cookies without knowing environment secrets.
- **Implemented Fix:** Removed all hardcoded credentials and fallback secrets from `auth.ts` and `README.md`. Login now fails closed (`503`) if neither `ADMIN_PASSWORD_HASH` nor `ADMIN_PASSWORD` is configured, uses OWASP `scrypt` (`N=16384, r=8, p=1`), and falls back only to a per-DB 256-bit CSPRNG runtime key (`auth_runtime_key`) when `SESSION_SECRET` is omitted. Added `scripts/setup-admin-secrets.mjs`.
- **Testing Evidence:** Tracked file secret scan (`208` files) and client bundle scan (`60` static files) returned `0` credential hits; `security_test_suite.mjs` Test 7 confirmed forged cookies using guessed secrets receive `401` (API) and `307` (admin routes).
- **Current Status:** **Verified Fixed in Code** — **MANDATORY PRODUCTION ACTION:** Rotate the live production password on Vercel immediately and set `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` (see `SECURITY_DEPLOYMENT_GUIDE.md`).

---

### V-02: Missing Brute-Force Rate Limiting & MFA Support on Admin Login
- **Severity:** **Critical**
- **Affected Files / Endpoints:** `src/app/api/auth/login/route.ts`, `src/lib/server/rate-limit.ts`, `src/app/admin-login/page.tsx`
- **Root Cause:** `/api/auth/login` accepted unlimited password attempts with no per-IP/account throttling and no second factor support.
- **Security Impact:** Exposed the admin account to automated online credential-stuffing and password-guessing attacks.
- **Implemented Fix:** Added dual in-memory + SQLite `rate_limits` lockout (`recordFailedLoginAttempt`, `isLoginLocked`) locking for 15 minutes upon 5 consecutive failed attempts (`HTTP 429` + `Retry-After`) and emitting `AUTH_FAILURE` / `AUTH_LOCKOUT` events. Added optional RFC 6238 Base32 TOTP 2FA (`ADMIN_TOTP_SECRET`) with conditional login UI input.
- **Testing Evidence:** `security_test_suite.mjs` Test 9 sent 5 failed logins (`401`) and confirmed attempt #6 was immediately rejected with `429` + positive `Retry-After` header.
- **Current Status:** **Verified Fixed** (optional `ADMIN_TOTP_SECRET` setup documented for production MFA enablement).

---

### V-03: Unprotected Statistics Endpoint & Health Internal Metadata Disclosure
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/app/api/stats/route.ts`, `src/app/api/health/route.ts`
- **Root Cause:** `/api/stats` lacked `requireAdmin()` authorization, and `/api/health` exposed Node.js version, database engine type, record counts, and raw caught error messages to unauthenticated visitors.
- **Security Impact:** Anonymous users could inspect administrative dashboard counts, tech stack versions, and internal failure diagnostics for reconnaissance.
- **Implemented Fix:** Gated `GET /api/stats` behind `requireAdmin(request)` with `private, no-store`. Scoped unauthenticated `GET /api/health` output strictly to `{ status: "ok", timestamp }` while limiting operational counts to authenticated admins and suppressing internal error strings.
- **Testing Evidence:** `security_test_suite.mjs` Test 6 verified `GET /api/stats` returns `401` unauthenticated and `GET /api/health` returns `undefined` for `nodeVersion`, `database`, and `counts`.
- **Current Status:** **Verified Fixed**.

---

### V-04: Lack of Server-Side Admin Page Gate & Client `localStorage` Session Token
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/proxy.ts`, `src/lib/malamahanadu-store.ts`, `/admin/*`
- **Root Cause:** No Next.js proxy guard blocked unauthenticated requests to `/admin/*` before HTML/RSC rendering, and the frontend stored a `"adminToken"` marker inside `window.localStorage`.
- **Security Impact:** Unauthenticated clients could fetch `/admin/*` static/RSC shells before client redirect and relied on mutable `localStorage` state.
- **Implemented Fix:** Implemented `src/proxy.ts` verifying `mm_admin_session` cookie payload, role, expiry, and `SESSION_SECRET` HMAC signature for `/admin` & `/admin/*` requests (`307` redirect to `/admin-login`). Replaced `localStorage["adminToken"]` in `malamahanadu-store.ts` with in-memory session state synced from `/api/bootstrap` and `/api/auth/session` and scrubbed any legacy `adminToken` key on logout/startup.
- **Testing Evidence:** `security_test_suite.mjs` Tests 6–7 & live browser verifier confirmed `/admin/dashboard` redirects (`307` -> `/admin-login`) unauthenticated and with forged cookies; static source & bundle scan confirmed `0` references setting `localStorage["adminToken"]`.
- **Current Status:** **Verified Fixed**.

---

### V-05: Missing Logout Session Revocation & Overlong Session/Cookie Controls
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/lib/server/auth.ts`, `src/app/api/auth/logout/route.ts`, `src/lib/server/db.ts`
- **Root Cause:** Session tokens lacked `jti` revocation tracking, `role` assertion, and credential version binding; signing out only cleared the browser cookie without invalidating stolen tokens server-side.
- **Security Impact:** A captured session cookie remained valid until its expiry even after clicking Logout or rotating admin credentials.
- **Implemented Fix:** Added `jti`, `role: "admin"`, `ver` (`getActiveSessionVersion()`), and `12h` max lifetime to session tokens. Created SQLite `revoked_tokens` table queried on every verification and populated on `POST /api/auth/logout` via `revokeSessionToken()`. Changed admin cookie `SameSite` policy to `strict`.
- **Testing Evidence:** `security_test_suite.mjs` Test 9 verified replaying a pre-logout `mm_admin_session` cookie after `POST /api/auth/logout` is immediately rejected with `401`.
- **Current Status:** **Verified Fixed**.

---

### V-06: Missing Cross-Origin CSRF Validation & Non-HttpOnly Poll Cookie
- **Severity:** **High**
- **Affected Files / Endpoints:** `src/lib/server/http.ts`, all mutating API routes, `src/app/api/poll/route.ts`
- **Root Cause:** State-changing API handlers did not validate `Origin` / `Referer` / `Sec-Fetch-Site`, and `mm_poll_voted` was writable by JavaScript (`httpOnly: false`).
- **Security Impact:** Permitted cross-site request forgery probes and client-side tampering with voting state cookies.
- **Implemented Fix:** Implemented `requireSameOrigin()` enforcing allowed origin & `Sec-Fetch-Site !== "cross-site"` checks inside `requireAdmin()` and across public `POST` endpoints (`/api/auth/login`, `/api/poll`, `/api/stats/visit`, `/api/track`). Marked `mm_poll_voted` `httpOnly: true`.
- **Testing Evidence:** `security_test_suite.mjs` Test 7 confirmed cross-origin `POST /api/poll` and `POST /api/track` with `Origin: https://evil-attacker.example` return `403`.
- **Current Status:** **Verified Fixed**.

---

### V-07: Missing Security Headers & Exposed Framework Header (`X-Powered-By`)
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `next.config.ts`, `src/proxy.ts`, all responses
- **Root Cause:** `next.config.ts` did not configure `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`, or `poweredByHeader: false`.
- **Security Impact:** Left pages exposed to clickjacking, MIME-sniffing, weak referrer leakage, cross-origin resource embedding, and framework fingerprinting.
- **Implemented Fix:** Configured comprehensive `headers()` in `next.config.ts`, set `poweredByHeader: false`, added conditional HTTPS `Strict-Transport-Security` in `src/proxy.ts`, and added `X-Robots-Tag: noindex, nofollow` on `/admin*`, `/admin-login`, `/api/*`, and blocked paths.
- **Testing Evidence:** `security_test_suite.mjs` Tests 1 & 2 verified all 8 headers, absent `X-Powered-By`, and HTTPS-only HSTS; browser verifier confirmed 0 CSP violations.
- **Current Status:** **Verified Fixed**.

---

### V-08: Aadhaar Duplicate Registration Member ID Enumeration
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/app/api/members/route.ts`, `POST /api/members`
- **Root Cause:** Submitting an already-registered Aadhaar returned HTTP `409` containing the existing member's unique `MM-...` Member ID in the error message.
- **Security Impact:** Allowed attackers to enumerate valid Member IDs from guessed/leaked Aadhaar numbers and then fetch verification profile details via `/api/members/verify/[memberId]`.
- **Implemented Fix:** Removed the Member ID from the duplicate `409` response and enforced IP-scoped rate limiting (`10/10m` on `/api/members` `POST`, `25/min` on `/api/members/verify/[memberId]`).
- **Testing Evidence:** `security_test_suite.mjs` Test 9 verified duplicate Aadhaar `POST` returns `409` without matching `/MM-[A-Z]+/i`.
- **Current Status:** **Verified Fixed**.

---

### V-09: Unbounded Request Bodies, Path/Record ID Validation Gaps, & SQL Pattern Risk
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/lib/server/http.ts`, `validators.ts`, `repositories.ts`, `/api/**/[id]`, `/api/track`
- **Root Cause:** `parseJsonBody()` had no strict byte cap; `[id]` route params were not pre-validated; `repositories.ts` interpolated a sequence key variable into SQL; CMS payload validation did not reject `<script>` / `on*=` / prototype-pollution keys (`__proto__`, `constructor`, `prototype`).
- **Security Impact:** Enabled memory/CPU payload exhaustion, prototype pollution / stored XSS risk in admin CMS overrides, and brittle dynamic SQL handling.
- **Implemented Fix:** Added byte-bounded `parseJsonBody(request, maxBytes)` returning `413`, added `isValidRecordId()`, removed SQL template interpolation in `allocateNextSequence()`, and rejected XSS/dangerous keys in `validateCmsSectionPayload()`.
- **Testing Evidence:** `security_test_suite.mjs` Tests 8 & 9 verified `413` on oversized `/api/auth/login` and `/api/track`, `400` on SQLi-shaped `[id]`, and `400` on `<script>`/`javascript:` CMS payload.
- **Current Status:** **Verified Fixed**.

---

### V-10: Sensitive Path Probe Exposure, Missing Media Hotlink/Sandbox Controls, & Production Sourcemap Risk
- **Severity:** **Medium**
- **Affected Files / Endpoints:** `src/proxy.ts`, `src/app/api/uploads/[filename]/route.ts`, `next.config.ts`
- **Root Cause:** No uniform block rejected probes to `.env*`, `.git*`, `.sqlite*`, `docs/`, `scripts/`, `*.map`; `/api/uploads/[filename]` lacked explicit canonical path containment, sandbox CSP, and cross-site hotlink guards; client `console.log` removal wasn't enforced in `next.config.ts`.
- **Security Impact:** Increased risk of config/backup probing, third-party media bandwidth scraping, and readable debugging output in production.
- **Implemented Fix:** Added path probe blocking (`404`), upload canonical containment + `Content-Security-Policy: default-src 'none'; sandbox` + `Cross-Origin-Resource-Policy: same-site` + cross-site hotlink rejection (`403`), `productionBrowserSourceMaps: false`, and production `compiler.removeConsole`.
- **Testing Evidence:** `security_test_suite.mjs` Tests 4, 5, & 8 plus `.next/static` inspection (`0` `.map` files, `0` `console.log(` hits).
- **Current Status:** **Verified Fixed**.

---

### V-11: Vulnerable npm Dependencies (`cross-spawn`, `minimatch`)
- **Severity:** **Critical / Low** (per npm advisory classification)
- **Affected Files / Endpoints:** `package-lock.json`
- **Root Cause:** Outdated transitive dev/tooling dependencies `cross-spawn` (ReDoS critical advisory) and `minimatch` (low advisory).
- **Security Impact:** Exposed build/CLI tooling environments to dependency advisory risks.
- **Implemented Fix:** Executed `npm audit fix` updating locked resolutions cleanly.
- **Testing Evidence:** `npm audit --json` after final build returned `0` vulnerabilities across 640 packages.
- **Current Status:** **Verified Fixed**.
