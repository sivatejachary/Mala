# API & End-to-End Test Results — Mala Mahanadu Portal

**Test Environment:** Isolated temporary PostgreSQL schema (`PG_STAGING_SCHEMA=staging_audit`) on production standalone Next.js 16.4.6 build (`http://127.0.0.1:3099`).
**Production Isolation Proof:** Before suite `public` row counts = `{ members: 1, donations: 0, complaints: 0 }`; After full write-op API + Playwright E2E suite = `{ members: 1, donations: 0, complaints: 0 }`. `staging_audit` schema dropped cleanly after testing.

---

## 1. Build, Type Safety, Dependency, & Static Asset Verification (`npm run check`)

| Check | Outcome | Exact Output |
| --- | --- | --- |
| **ESLint (`npm run lint`)** | **Pass** | `0` errors (`55` pre-existing `@next/next/no-img-element` warnings unchanged) |
| **TypeScript Strict (`tsc --noEmit`)** | **Pass** | `0` errors |
| **Next.js Build (`next build`)** | **Pass** | Compiled `8.4s`, TypeScript `16.8s`, `31/31` static routes generated + `ƒ Proxy (Middleware)` + `/api/public-bootstrap` |
| **Dependency Audit (`npm audit --json`)** | **Pass** | `0` vulnerabilities across `657` dependencies (`307` prod, `312` dev, `89` optional) |
| **Production `.next/static/` Scan** | **Pass** | `60` static files, `39` JS chunks, `0` `.map` files, `0` secret/token leaks |

---

## 2. Isolated Staging API Security & Functional Suite (`task-6617`)

| Endpoint(s) | Security & Functional Checks Executed | Observed Result |
| --- | --- | --- |
| **Performance Endpoints** (`/api/bootstrap`, `/api/public-bootstrap`) | Cold initialized fetch (`2,800ms` cross-continent local->US, `20,703B`); warm fetch (`42ms`, `20,703B`); pure public snapshot (`42ms`, `20,644B`, `public, s-maxage=30, stale-while-revalidate=120`, zero `authenticated`/`mfaEnabled` keys) | **Pass** |
| **Auth & MFA** (`/api/auth/login`, `/api/auth/logout`, `/api/auth/session`, `/api/admin/security`) | Missing OTP -> `401` (`mfaRequired: true`); valid TOTP login -> `200` (`HttpOnly; SameSite=Strict`); `/api/admin/security` -> `200` (`mfaConfigured: true`, `recoveryCodesConfigured: true`); logout -> revoked cookie replay on `/api/members` -> `401`; single-use recovery code 1st login -> `200`, replay of burned recovery code -> `401`; per-IP brute force -> `[401x5, 429]`; cross-IP 18-IP lockout -> `[401x16, 429, 429]` | **Pass** |
| **Memberships** (`/api/members`, `/api/members/[id]`, `/api/members/verify/[memberId]`) | Unauth list -> `401`; cross-origin CSRF POST -> `403`; SSRF `127.0.0.1` `photoDataUrl` -> `400`; valid registration -> `201` (`MM-TS-STATE-0003`); duplicate Aadhaar -> `409` without Member ID disclosure; **concurrent 2x `Promise.all` duplicate Aadhaar race** -> `[201, 409]`; `/api/members/verify/...` -> `200` masking Aadhaar (`********0123`) & phone (`******3210`); SQLi `[id]` PATCH -> `400`; admin approval PATCH -> `200`; admin cleanup DELETE -> `200` | **Pass** |
| **Donations** (`/api/donations`, `/api/donations/[id]`) | Unauth GET -> `401`; negative amount `-500` -> `400`; mass-assignment `status: "verified"` -> `201` forced `status: "pending"`; **UTR reference replay** -> `409`; **10-min identical rapid duplicate** -> `409`; admin verify PATCH -> `200` & DELETE cleanup -> `200` *(automated gateway webhooks N/A for offline pledges)* | **Pass** |
| **Complaints & Tracking** (`/api/complaints`, `/api/complaints/[id]`, `/api/track`) | Unauth GET -> `401`; XSS `data:text/html` attachment -> `400`; valid submit -> `201`; wrong phone IDOR track -> `404`; valid track -> `200` (`trackLeaksPii: false`); admin PATCH -> `200` & DELETE cleanup -> `200` | **Pass** |
| **Polls, CMS, Uploads, & Gallery** (`/api/poll`, `/api/content`, `/api/upload`, `/api/uploads/[filename]`, `/api/gallery`, `/api/gallery/[id]`) | Poll vote -> `200` (`HttpOnly` cookie set), cookie replay -> `alreadyVoted: true`; CMS `<script>` + `169.254.169.254` SSRF -> `400`; spoofed HTML `.png` upload -> `400`; real 1x1 PNG upload -> `201`; cross-site hotlink -> `403`; upload response header **`content-security-policy: default-src 'none'; sandbox`**; private `priv-secret.png` unsigned -> `401`, valid signed `?exp=&sig=` -> `200` (`Cache-Control: private, no-store, max-age=0`); `DELETE /api/upload` unauth -> `401`, protected `malamahanadu/brand/logo` -> `400`; gallery POST & DELETE -> `201` & `200` | **Pass** |
| **Edge Security, Anti-Cloning, & SEO** | `13/13` sensitive probes (`/.env*`, `/.git/config`, `/SECURITY*.md`, `/PERFORMANCE_REPORT.md`, `/API_TEST_RESULTS.md`, `/PRODUCTION_READINESS.md`, `/AGENTS.md`, `/backups/test.sql`, traversal) -> `404`; `HTTrack 3.0x` & `sqlmap/1.7` -> `403`; `Googlebot/2.1` -> `200`; `/robots.txt`, `/sitemap.xml`, `/page-sitemap.xml` -> `200`; `70` concurrent API polls -> `60`x`200` + `10`x`429`; `100` concurrent `GET /` page loads -> `100`x`200` + `0`x`429` | **Pass** |

---

## 3. Desktop, Tablet, & Mobile Browser E2E Verification (`staging_audit`)

Verified cleanly in Chromium (`0` console errors, `0` CSP errors, `0` failed `>=400` asset requests):
- **Desktop (`1440x900`):** Home hero carousel, breaking marquee ticker, FAQ accordion (14 items), region switcher, Telugu/English toggle, Maha Dharna Yes/No poll vote & percentage bars, `/gallery` category filters & modal, `/membership` form registration -> ID Card & `112x112` `data:image/png;base64` QR card, `/verify` masked verification after approval, `/complaints` -> `/track` 4-stage flow, `/donations` tab switches & submission, `/about`, `/key-persons`, `/district-persons`, `/knowledge-centre`, `/notices/gs-ts-1`, and SEO `<link rel="canonical">` + `robots` + JSON-LD.
- **Tablet (`768x1024`):** `/`, `/membership`, `/gallery` verified clean (`761.33px <= 768px`, zero horizontal overflow).
- **Mobile (`390x844`):** `/`, `/membership`, `/complaints`, `/donations`, `/track` verified clean (`383.33px <= 390px`, zero horizontal overflow; mobile drawer opens/closes cleanly).
- **Admin Portal & Empty State QA:** Unauth `/admin` -> `307` `/admin-login`; signed in via single-use recovery code (ephemeral staging test credential) -> `/admin/dashboard` KPI counts; verified `/admin/members` approval, `/admin/complaints`, `/admin/donations`, scrollable `/admin/gallery` modal, `/admin/content` empty Google Forms & Ads states, and `Clear Poll` verifying `/` renders empty-poll UI (`0` radio buttons, zero `LIVE` badge, zero fake data).
