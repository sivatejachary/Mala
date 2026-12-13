# Security Test Results — Mala Mahanadu Portal

**Test Environment:** Local production standalone build at `http://127.0.0.1:3099` (`NODE_ENV=production`, Next.js 16.4.6 Turbopack, `.env.local` scrypt hash + 32-byte `SESSION_SECRET` configured).
**Safety Compliance:** Zero penetration, fuzzing, or load tests were run against the live production domain (`https://www.malamahanadu.org/`).

---

## 1. Build, Type Safety, & Static Checks

| Check | Command | Outcome | Observed Metrics |
| --- | --- | --- | --- |
| **ESLint Check** | `npm run lint` (via `npm run check`) | **Pass** | `0` errors (`54` pre-existing `no-img-element` warnings unchanged) |
| **TypeScript Strict Check** | `tsc --noEmit` (via `npm run check`) | **Pass** | `0` errors |
| **Production Build** | `next build` (via `npm run check`) | **Pass** | Compiled in `4.1s`; `31/31` static pages generated in `3.2s`; `0` Turbopack dynamic-FS trace warnings; `ƒ Proxy (Middleware)` and `/page-sitemap.xml` built cleanly |
| **Dependency Vulnerability Audit** | `npm audit --json` | **Pass** | `0` vulnerabilities (`info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0`, `total: 0`) across `640` packages (`292` prod, `311` dev, `88` optional) after resolving `cross-spawn` & `minimatch` |
| **Source Code & Token Scan** | Custom Node scan across `208` tracked files + `src/`, `scripts/`, `README.md`, `.env.example`, `next.config.ts` | **Pass** | `0` hardcoded credential strings, private keys, or `localStorage.setItem(..., "adminToken")` occurrences |
| **Production Bundle & Source Map Audit** | Recursive check of `.next/static/` | **Pass** | `60` total static files, `0` `.map` files (`productionBrowserSourceMaps: false`), `0` secret/token/`console.log(` pattern hits in client JS chunks |

> **Tooling Scope Note:** Standalone external binaries (`OWASP ZAP`, `Semgrep`, `Gitleaks`, `Trivy`, `Bandit`/`pip-audit` — no Python runtime in repo) were not installed in the local workspace shell; static analysis, secret scanning, dependency auditing, API penetration testing, database integrity/recovery checks, and real browser verification were executed via `npm audit`, ESLint, `tsc`, custom Node suites, and Playwright-backed browser inspection.

---

## 2. Dynamic Security & Penetration Test Suite (`9/9` Passed)

Executed against `http://127.0.0.1:3099` with `0` failures (`totalTests: 9`, `passed: 9`, `failed: 0`):

| # | Test Suite | Result | Duration | Observed Evidence |
| --- | --- | --- | --- | --- |
| 1 | **Security Headers & Stack Masking** | **Pass** | `603ms` | `GET /` -> `200`, `CSP` (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `COOP: same-origin`, `CORP: same-site`, `X-Permitted-Cross-Domain-Policies: none`; `X-Powered-By` absent |
| 2 | **HTTPS-Conditional HSTS** | **Pass** | `23ms` | Absent on plain HTTP `127.0.0.1:3099`; emitted `Strict-Transport-Security: max-age=31536000; includeSubDomains` when `x-forwarded-proto: https` |
| 3 | **SEO Preservation & AI Disallow** | **Pass** | `186ms` | `Googlebot` UA on `/` -> `200`; `/robots.txt` (`200`) includes `GPTBot`, `CCBot`, `Google-Extended` rules + both sitemaps; `/sitemap.xml` & `/page-sitemap.xml` both return `200` XML without `/admin` |
| 4 | **Sensitive File Probe Blocking** | **Pass** | `34ms` | `9/9` paths (`/.env`, `/.env.local`, `/.git/config`, `/data/malamahanadu.sqlite`, `/scripts/setup-admin-secrets.mjs`, `/package.json`, `/wp-login.php`, `/static/app.js.map`, `/backup.sql`) returned `404` + `X-Robots-Tag: noindex, nofollow` |
| 5 | **Scanner & Hotlink Blocking** | **Pass** | `21ms` | `sqlmap/1.8`, `HTTrack/3.0`, `Scrapy/2.11` blocked with `403`; cross-site hotlink (`Referer: https://pirate-clone.example/steal`) on `/sites/malamahanadu/hero-banner-1.png` blocked (`403`), while `https://www.malamahanadu.org/` allowed (`200`) |
| 6 | **RBAC & `/api/health` Minimization** | **Pass** | `168ms` | Public `/api/health` (`200`) omitted `nodeVersion`, `database`, `counts`; `/admin/dashboard` redirected `307` -> `/admin-login`; all `12` protected routes (`GET` `/api/members`, `/complaints`, `/donations`, `/stats`, `/admin/security`; mutations on `/content`, `/poll`, `/gallery`, `/upload`, `/members/[id]`, `/complaints/[id]`, `/donations/[id]`) returned `401` |
| 7 | **Forged Session & CSRF Defense** | **Pass** | `48ms` | Unsigned/tampered `mm_admin_session` cookie rejected (`401` on `/api/members`, `307` on `/admin/dashboard`); cross-origin `POST /api/poll` and `POST /api/track` with `Origin: https://evil-attacker.example` rejected (`403`) |
| 8 | **Payload Limits & Traversal Guard** | **Pass** | `35ms` | `12 KB` body on `/api/auth/login` (>8KB) & `25 KB` body on `/api/track` (>16KB) rejected (`413`); `/api/uploads/..%2F..%2Fpackage.json` blocked (`404`) |
| 9 | **Brute-Force, XSS, Upload, Enumeration, & Revocation** | **Pass** | `502ms` | 5 failed logins returned `401`, attempt #6 locked out (`429` + `Retry-After`); valid login issued `HttpOnly; SameSite=Strict` cookie; `/api/admin/security` returned `200` with `60` live telemetry events; SQLi `[id]` -> `400`; `<script>`/`javascript:` CMS payload -> `400`; HTML-disguised `.png` upload -> `400`; duplicate Aadhaar -> `409` without Member ID disclosure (+ cleanup); `POST /api/auth/logout` revoked JTI so cookie replay returned `401` |

### Anti-Scraping Burst Check
- **Legitimate Navigation:** `100` rapid sequential `GET` requests across `/`, `/about`, `/key-persons`, `/membership`, `/complaints`, `/donations`, `/track`, `/verify`, `/knowledge-centre`, and `/gallery` returned `0` non-`200` responses.
- **Automated API Scraping:** Rapid requests to `/api/health` from an isolated synthetic IP header triggered HTTP `429` cleanly at request `#61` (`EDGE_API_BURST_MAX = 60` per `10s`).

---

## 3. Database Backup & Recovery Drill

| Check | Output |
| --- | --- |
| **Online Snapshot (`node scripts/backup-sqlite.mjs`)** | `status: "verified"`, file size `151,552` bytes, `PRAGMA integrity_check` = `"ok"`, verified tables including `gallery_items: 21`, `poll_options: 2`, `security_events: 73`, `revoked_tokens: 1`, `rate_limits: 6` |
| **Restore Verification Drill** | Copied snapshot to isolated temp target (`restored-verify.sqlite`), verified `PRAGMA integrity_check` = `"ok"` and confirmed `gallery_items = 21` and `security_events = 73` before cleaning temporary file |

---

## 4. Browser Functional, Responsive, SEO, & Performance Verification

Verified via interactive browser inspection against `http://127.0.0.1:3099/`:
- **Security & Console Cleanliness:** `0` console errors and `0` CSP violations across desktop, mobile, `/admin-login`, and all `9` subpages. Unauthenticated `http://127.0.0.1:3099/admin/dashboard` automatically redirected to `/admin-login`.
- **Rapid Subpage Navigation:** Back-to-back navigation across `/about` (`517ms`), `/key-persons` (`384ms`), `/membership` (`415ms`), `/complaints` (`401ms`), `/donations` (`417ms`), `/track` (`324ms`), `/verify` (`348ms`), `/knowledge-centre` (`345ms`), and `/gallery` (`430ms`) succeeded on first attempt (`HTTP 200`, `0` `429` responses, all visible images intact).
- **UI, Animations, & Responsiveness:** Telugu SSR default (`<html lang="te">`, `"మాల మహానాడు — సమాజ సాధికారత"`), circular 3D hero carousel rotation, breaking ticker animation, Dec 27 Maha Dharna Yes/No poll controls, scheme filtering tabs, FAQ accordion toggle, EN/TE & All/Telangana/AP filters, footer 2-column layout, `"NavaVeera Technologies"` credit, and mobile (`390x844`) zero overflow (`383.33px <= 390px`) all verified intact.
- **Endpoint Latencies (Post-Hardening Server Benchmark):** `/` `64ms` (`200`), `/membership` `405.8ms` (`200`), `/api/bootstrap` `15.1ms` (`200`), `/page-sitemap.xml` `3.9ms` (`200`).
- **Sandbox Limitation Note:** The browser inspection subagent runs in an isolated Web Worker blocking `page.evaluate` JS queries for `window.performance` NavigationTiming and `window.localStorage.getItem("adminToken")`; removal of `localStorage["adminToken"]` writes was verified across source code and compiled `.next/static` JS chunks instead.
