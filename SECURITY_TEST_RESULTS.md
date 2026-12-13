# Security Test Results — Mala Mahanadu Portal

**Test Environment:** Local production standalone build at `http://127.0.0.1:3099` (`NODE_ENV=production`, Next.js 16 Turbopack, PostgreSQL over TLS `sslmode=require`, Cloudinary CDN `mxfoboyl`, `.env.local` configured).
**Safety Compliance:** Zero destructive payloads, brute-force attacks, or burst traffic were sent to `https://www.malamahanadu.org/`. Synthetic test probes created in PostgreSQL `rate_limits` and `security_events` were automatically scrubbed (`T8_Cleanup`).

---

## 1. Static Code, Build, Dependency, & Secret Audits

| Check | Command / Tool | Result | Exact Observed Output |
| --- | --- | --- | --- |
| **ESLint Check** | `npm run lint` (via `npm run check`) | **Pass** | `0` errors |
| **TypeScript Check** | `tsc --noEmit` (via `npm run check`) | **Pass** | `0` errors (strict mode) |
| **Production Build** | `next build` (via `npm run check`) | **Pass** | `31` static routes built + `ƒ Proxy (Middleware)` & dynamic API handlers |
| **Dependency Audit** | `npm audit --json` | **Pass** | `0` vulnerabilities (`info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0`, `total: 0`) across `657` dependencies (`307` prod, `312` dev, `89` optional) |
| **Static Bundle & Source Maps** | `.next/static/` Node recursive audit | **Pass** | `60` total static files, `39` JS chunks, `0` `.map` files (`productionBrowserSourceMaps: false`), `0` credential/connection-string leaks in compiled JS |
| **Tracked Source Secret Scan** | Tracked repository pattern scan | **Pass** | `0` hardcoded secrets/credentials in code or docs (DB & Cloudinary rotation tracked cleanly as infra action) |

> **Tooling Scope Note:** Standalone external scanners (`OWASP ZAP`, `Semgrep`, `Gitleaks`, `Trivy`, `Bandit`/`pip-audit` — no Python runtime in project) are not installed locally; static analysis, dependency scanning, bundle/secret verification, dynamic penetration testing, PostgreSQL backup verification, and live Chromium verification were run directly using ESLint, `tsc`, `npm audit`, Node penetration scripts, and the isolated browser agent.

---

## 2. Dynamic Penetration Test Results (`T1` – `T8` on `http://127.0.0.1:3099`)

| Test ID | Suite | Outcome | Observed Evidence |
| --- | --- | --- | --- |
| **T1** | **Security Headers & Stack Stripping** | **Pass** | `GET /` -> `200`; `Content-Security-Policy` present (`frame-ancestors 'self'`); `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()`; `X-Frame-Options: SAMEORIGIN`; `COOP: same-origin`; `CORP: same-site`; `X-Powered-By: null`; `Strict-Transport-Security: max-age=31536000; includeSubDomains` verified with `x-forwarded-proto: https` |
| **T2** | **Sensitive File & Traversal Blocking (`13/13`)** | **Pass** | HTTP `404` on all 13 probes: `/.env`, `/.env.local`, `/.git/config`, `/SECURITY_AUDIT.md`, `/VULNERABILITIES_REPORT.md`, `/ANTI_CLONING_REPORT.md`, `/AGENTS.md`, `/README.md`, `/package.json`, `/next.config.ts`, `/backups/test.sql`, `/tsconfig.json`, `/..%2F..%2Fpackage.json` |
| **T3** | **Anti-Cloning, Crawlers, & Hotlinking** | **Pass** | `HTTrack 3.0x` -> `403`, `sqlmap/1.7` -> `403`, `Scrapy/2.11` -> `403`; `Googlebot/2.1` -> `200`; `/robots.txt` -> `200` (contains `GPTBot`, `ClaudeBot`, `Bytespider` disallows); `/sitemap.xml` & `/page-sitemap.xml` -> `200`; cross-site hotlinks (`Referer: https://evil-cloner.example/`) on `/api/uploads/...` and `/images/logo.jpg` -> `403` |
| **T4** | **Admin Auth, RBAC, CSRF, & Input Validation** | **Pass** | `GET /admin` -> `307` redirect to `/admin-login`; unauthenticated `GET` `/api/admin/security`, `/api/members`, `/api/donations`, `/api/complaints`, & `POST /api/upload` -> `401`; cross-origin `POST /api/auth/login` (`Origin: https://evil-attacker.example`, `Sec-Fetch-Site: cross-site`) -> `403`; SQLi payload `' OR 1=1 --` -> `401`; `/api/uploads/..%2F..%2F.env` -> `404` |
| **T5** | **Public Snapshot & PII Minimization** | **Pass** | `GET /api/bootstrap` -> `200` with strictly public keys (`items`, `poll`, `authenticated`, `mfaEnabled`, `overrides`, `visitors`); zero Aadhaar or private phone numbers exposed (`leaksAadhaarOrPhone: false`); seeded member count is `0` (`MM-2025-0001` cleanly returns `404`) |
| **T6** | **Per-IP & Cross-IP Account Brute-Force Lockout** | **Pass** | **Single IP:** attempts `1–5` returned `401`, attempt `#6` returned `429`. **Cross-IP distributed (`18` distinct `x-vercel-forwarded-for` IPs `198.51.100.50..67` targeting same account):** attempts `1–16` returned `401`, attempts `#17` & `#18` locked out with `429` (`AUTH_LOCKOUT` logged) |
| **T7** | **Edge API Burst Throttle vs Page Navigation** | **Pass** | `70` concurrent `GET /api/auth/session` hits in `201ms` (`198.51.100.77`) -> **`60` x `200`**, **`10` x `429`** (`EDGE_API_BURST_MAX = 60` / `10s`); `100` concurrent `GET /` page requests in `391ms` (`198.51.100.78`) -> **`100` x `200`**, **`0` x `429`** |
| **T8** | **Synthetic Test Probe Cleanup** | **Pass** | Cleaned `21` synthetic `rate_limits` rows and `34` synthetic `security_events` rows (`maxSecId` restored cleanly to `81`) |

---

## 3. PostgreSQL Backup Verification Drill

| Check | Output |
| --- | --- |
| **`node --env-file=.env.local scripts/backup-postgres.mjs`** | `"status": "verified"`, snapshot size `210,581` bytes, exact verified table counts: `members: 0`, `donations: 0`, `complaints: 0`, `gallery_items: 22`, `poll_options: 2`, `site_metrics: 5`, `sequences: 0`, `site_content: 27`, `security_events: 45` (local snapshot directory removed after verification so zero dumps sit unencrypted in workspace) |

---

## 4. Browser UI, QR Safety, Mobile Responsive, & Performance Verification (`http://127.0.0.1:3099`)

Executed via headless Chromium verification agent (read-only routes; no test member rows inserted into production PostgreSQL):
- **Desktop (`1280x800`) Route Matrix:**
  - `/` (`200`): `52/52` active `<img>` tags visible (`3` inactive hidden carousel slides), hero carousel transitions/dot controls & FAQ accordion (`aria-expanded` toggle across 8 items) functional.
  - `/membership` (`200`, `1263 ms` navigation): front preview card (`7` visible `<img>` tags) & back QR tab (`వెనుక భాగం (QR)`) verified rendering `<img alt="తనిఖీకి స్కాన్ చేయండి">` at **`112x112 px`** with PNG **`data:image/png;base64,...`** (`V-14` verified fixed).
  - `/gallery` (`200`, `585 ms`): `24/24` visible Cloudinary/gallery `<img>` elements intact.
  - `/track` (`200`, `489 ms`): `2/2` visible `<img>` elements intact.
  - `/admin` unauthenticated (`487 ms`): cleanly redirected (`307`) to `/admin-login`, displaying only the sign-in form with zero admin markup leaked.
- **Mobile (`390x844`) Layout & Drawer:**
  - `/` mobile (`773 ms`): `html`, `body`, and `main` measured **`383.33 px`** (`<= 390 px`, zero horizontal overflow); `51` visible images inside bounds; mobile menu drawer toggled cleanly.
- **Browser Console, CSP, & Network Health:** `0` console errors, `0` page errors, `0` CSP violations, `0` failed HTTP `>= 400` asset/API responses across all routes.
- **Sandbox Limitation Note:** `page.evaluate()` is disabled inside the isolated browser worker sandbox, so NavigationTiming DOM metrics (`domContentLoadedEventEnd`, `loadEventEnd`) could not be read directly from `window.performance`; `page.goto()` wall-clock timings (`487–1263 ms`), bounding boxes, and asset integrity were recorded directly instead.
