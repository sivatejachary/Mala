# Security Audit Report — Mala Mahanadu Portal

**Audit Scope:** Full-stack audit and hardening of the Mala Mahanadu Next.js 16 (App Router, React 19, TypeScript) community portal (`src/`, `scripts/`, `next.config.ts`, `package.json`, `public/`, `.env.example`, `README.md`, build output `.next/`).
**Test Target:** Local production standalone build at `http://127.0.0.1:3099` (no destructive tests were executed against `https://www.malamahanadu.org/`).

---

## 1. Architecture & Attack Surface Reviewed

| Layer | Components Audited | Controls Verified |
| --- | --- | --- |
| **Network Edge Proxy** | `src/proxy.ts` (Next.js 16 `proxy` convention) | Path probe blocking (`404`), scanner/cloner UA rejection (`403`), cross-site media hotlink protection (`403`), dual burst throttling (page `300/10s`, API `60/10s`), `/admin/*` SSR session gate (`307`), HSTS over HTTPS |
| **HTTP Security Headers** | `next.config.ts` & `src/proxy.ts` | `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies`, stripped `X-Powered-By` |
| **Authentication & MFA** | `src/lib/server/auth.ts`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/session`, `/admin-login` | Fail-closed when admin credentials unset (`503`), OWASP `scrypt` KDF, CSPRNG session secret fallback, optional RFC 6238 6-digit TOTP MFA, `HttpOnly; SameSite=Strict` cookies, session versioning & SQLite `revoked_tokens` JTI revocation |
| **Authorization & APIs** | All 22 API route handlers under `src/app/api/**` | Server-side `requireAdmin()` across `/api/members`, `/api/complaints`, `/api/donations`, `/api/stats`, `/api/admin/security`, `/api/content`, `/api/poll` (`PUT`/`DELETE`), `/api/gallery` mutations, `/api/upload`; `requireSameOrigin()` CSRF guard; byte-bounded JSON parser (`413`) |
| **Data & Validation** | `src/lib/server/db.ts`, `validators.ts`, `repositories.ts` | Parameterized `node:sqlite` queries, zero SQL string interpolation, strict record ID regex, XSS/`<script>`/`on*=`/prototype-pollution (`__proto__`) guards, magic-byte file verification, `0o700`/`0o600` file modes |
| **Frontend & Bundle** | `next.config.ts`, `malamahanadu-store.ts`, `admin-login/page.tsx` | `productionBrowserSourceMaps: false`, `compiler.removeConsole` in prod, removal of `localStorage["adminToken"]`, strict TypeScript compilation |
| **SEO & AI Controls** | `src/app/robots.ts`, `sitemap.ts`, `page-sitemap.xml/route.ts`, `layout.tsx` | Preserved `Googlebot`/`Bingbot` & `/sitemap.xml` + legacy `/page-sitemap.xml` (`200`), AI crawler `Disallow` rules, copyright ownership `<meta>` tags |

---

## 2. Executive Posture Summary

| Security Domain | Pre-Audit State | Post-Hardening Status | Verification Evidence |
| --- | --- | --- | --- |
| **Hardcoded Credentials / Secrets** | Static default password & HMAC fallback secret committed in repo | **Verified Fixed** | Removed from `auth.ts` & `README.md`; tracked file + bundle scan = `0` hits |
| **Password Storage & MFA** | Direct string compare without memory-hard KDF or MFA | **Verified Fixed** | `scrypt` (`N=16384,r=8,p=1`) + optional Base32 TOTP 2FA verified |
| **Brute-Force Protection** | Unlimited `/api/auth/login` attempts | **Verified Fixed** | 5-failure 15-min lockout returning `429` + `Retry-After` verified |
| **Session Revocation & Storage** | Client `localStorage["adminToken"]`, no logout JTI revocation | **Verified Fixed** | Removed `localStorage["adminToken"]`; revoked JTI replay returns `401` |
| **CSRF & Cross-Origin Writes** | No `Origin` / `Sec-Fetch-Site` check; poll cookie not `HttpOnly` | **Verified Fixed** | Cross-origin `POST`/`PUT`/`PATCH`/`DELETE` blocked with `403`; poll cookie `HttpOnly` |
| **Authorization & Telemetry Leaks** | `/api/stats` public; `/api/health` leaked Node/DB internals; duplicate Aadhaar `409` leaked Member ID | **Verified Fixed** | `/api/stats` & `/api/admin/security` require admin (`401`); minimal public `/api/health`; non-enumerable `409` |
| **Frontend Bundles & Source Maps** | `X-Powered-By` exposed; client logs & default sourcemaps unhardened | **Verified Fixed** | `0` `.map` files across 60 static bundle assets; `X-Powered-By` stripped |
| **Dependency Vulnerabilities** | `npm audit` reported `cross-spawn` (Critical) & `minimatch` (Low) | **Verified Fixed** | `npm audit --json` reports `0` vulnerabilities across 640 packages |
| **Managed Cloud Infrastructure** | Serverless `/tmp` SQLite fallback & unconfigured production env vars until set | **Manual Config Required** | See `SECURITY_DEPLOYMENT_GUIDE.md` for Vercel env vars, DB & Cloudflare WAF setup |

---

## 3. UI, Feature, & SEO Preservation Confirmation

- **Visual Design & UX:** Home page hero circular carousel, moving marquee news ticker, Dec 27 Maha Dharna spotlight & Yes/No poll, 2x2 pillar showcase, government welfare schemes, FAQ accordion, footer columns, and NavaVeera Technologies credit preserved with zero redesign.
- **Browser Check:** Zero console errors, zero CSP violations, zero horizontal mobile overflow (`383.33px <= 390px` on `390x844`), and HTTP `200` on all 9 subpages in rapid navigation burst.
- **Google Search Console Remediation:** Legacy WordPress sitemap `/page-sitemap.xml` (previously `404`) now dynamically mirrors `/sitemap.xml` (`200 application/xml`).
