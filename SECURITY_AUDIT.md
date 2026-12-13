# Security Audit Report — Mala Mahanadu Portal

**Audit Scope:** Complete full-stack security audit and hardening of the Mala Mahanadu Next.js 16 (App Router, React 19, TypeScript strict) portal running on **managed PostgreSQL (`pg` over TLS)** and **Cloudinary media CDN** (`src/`, `scripts/`, `next.config.ts`, `package.json`, `public/`, `.gitignore`, `.env.example`, build output `.next/`).
**Dynamic Penetration Test Target:** Local production standalone build at `http://127.0.0.1:3099` (`NODE_ENV=production`). Per safety policy, zero destructive attacks or load blasts were executed against `https://www.malamahanadu.org/`.

---

## 1. Architecture & Attack Surface Audited

| Layer | Files / Modules Reviewed | Controls Verified |
| --- | --- | --- |
| **Network Edge Proxy** | `src/proxy.ts` (Next.js 16 `proxy` convention) | Fail-closed edge HMAC admin cookie verification (requires configured `SESSION_SECRET >= 16` chars), trusted IP header precedence (`x-vercel-forwarded-for` -> `cf-connecting-ip` -> `x-real-ip` -> `x-forwarded-for`), sensitive path/file blocking (`404`), scanner/cloner UA blocking (`403`), cross-site media hotlink protection (`403`), dual burst throttling (pages `300/10s`, APIs `60/10s`), `/admin/*` SSR session gate (`307`), HTTPS-conditional HSTS, `X-Robots-Tag: noindex, nofollow` |
| **HTTP Security Headers** | `next.config.ts`, `src/proxy.ts` | `Content-Security-Policy`, `Strict-Transport-Security` (HTTPS), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies`, stripped `X-Powered-By` |
| **Authentication & MFA** | `src/lib/server/auth.ts`, `src/app/api/auth/*`, `src/app/admin-login/page.tsx` | Fail-closed when admin password env is unset (`503`), OWASP `scrypt` (`N=16384, r=8, p=1`), optional RFC 6238 Base32 TOTP 2FA (`ADMIN_TOTP_SECRET`), `HttpOnly; SameSite=Strict` cookies (`12h` expiry), session versioning (`ver`), dual per-IP (`5` failure threshold) + cross-IP account-wide (`15` failure threshold) PostgreSQL brute-force lockouts (`429`), fail-closed `isTokenRevoked()` + `revoked_tokens` PostgreSQL table + in-memory `__mmRevokedJtis` fallback |
| **Authorization & APIs** | All 22 API route handlers under `src/app/api/**` | Server-side `requireAdmin()` across `/api/members`, `/api/complaints`, `/api/donations`, `/api/stats`, `/api/admin/security`, `/api/content`, `/api/poll` (`PUT`/`DELETE`), `/api/gallery` mutations, `/api/upload`; `requireSameOrigin()` CSRF protection on admin & public mutating routes; strict byte-bounded `parseJsonBody()` (`413`) |
| **PostgreSQL & Validation** | `src/lib/server/db.ts`, `repositories.ts`, `validators.ts`, `scripts/backup-postgres.mjs` | Parameterized `pg` (`$1, $2...`) queries across all repositories, typed constant SQL lookup map in `getRowCount()`, advisory-locked transaction (`withTransaction`) covering duplicate Aadhaar detection (`DuplicateAadhaarError`), `isValidRecordId()`, `<script>` / `on*=` / `__proto__` / `constructor` / `prototype` validation guards |
| **Cloudinary & File Uploads** | `src/lib/server/cloudinary.ts`, `src/app/api/upload/route.ts`, `src/app/api/uploads/[filename]/route.ts` | Authenticated admin-only upload, 4 MB cap, MIME + magic-byte verification, masked-asterisk placeholder secret rejection (`isRealSecretValue`), canonical `path.resolve` containment on fallback local/DB uploads, `Content-Security-Policy: default-src 'none'; sandbox`, cross-site hotlink rejection (`403`) |
| **Frontend Sinks & SEO** | `SeoStructuredData.tsx`, `MembershipIdCard.tsx`, `malamahanadu-store.ts`, `robots.ts`, `sitemap.ts`, `page-sitemap.xml/route.ts` | `safeSerializeJsonLd()` HTML/script breakout escaping, QR PNG Data URL `<img>` replacing `dangerouslySetInnerHTML` SVG injection, zero `localStorage["adminToken"]`, `productionBrowserSourceMaps: false`, `compiler.removeConsole`, `Googlebot`/`Bingbot` + sitemaps open, AI scraper `Disallow` directives |

---

## 2. Executive Posture Summary

| Security Domain | Pre-Audit State | Post-Hardening Status | Verification / Remaining Action |
| --- | --- | --- | --- |
| **Credentials & Secret Hygiene** | Initial repo contained default credentials; later DB & Cloudinary credentials were pasted during setup | **Code Verified Clean; Secret Rotation Required** | `0` hardcoded secrets in tracked source or `.next/static` chunks; **mandatory owner action**: rotate PostgreSQL `DATABASE_URL` password, `CLOUDINARY_API_SECRET`, and `ADMIN_PASSWORD_HASH` in host dashboards & Vercel env vars |
| **Proxy Fail-Closed & IP Spoof Defense** | `x-forwarded-for` checked before platform proxy headers; `auth-fail` lacked cross-IP account lockout | **Verified Fixed** | Trusted `x-vercel-forwarded-for` priority; fail-closed proxy cookie verifier; per-IP lockout at #6 & cross-IP account lockout at #17 verified (`429`) |
| **Session & Token Revocation** | Client `localStorage["adminToken"]` & transient DB fail-open in `isTokenRevoked` | **Verified Fixed in Code** | Removed `localStorage["adminToken"]`; `revokeSessionToken()` populates PostgreSQL + `__mmRevokedJtis`; `isTokenRevoked()` now fails closed on DB error |
| **Concurrency & Database Integrity** | Duplicate Aadhaar pre-check outside transaction; SQL template table name in `getRowCount` | **Verified Fixed in Code** | Transactional duplicate Aadhaar check inside `withTransaction` (`DuplicateAadhaarError`); typed constant SQL map in `getRowCount()`; verified `backup-postgres.mjs` (`210,581` bytes) |
| **XSS & DOM Injection Sinks** | Unescaped `JSON.stringify` in `SeoStructuredData.tsx`; `dangerouslySetInnerHTML` SVG QR in `MembershipIdCard.tsx` | **Verified Fixed** | `safeSerializeJsonLd()` escaping + QR PNG `<img>` verified cleanly on `/membership` (`112x112` `data:image/png;base64`) with `0` console/CSP errors |
| **Dependencies & Build Hygiene** | Stale advisories in lockfile during initial setup; docs filenames unblocked at edge | **Verified Fixed** | `npm audit --json` = `0` vulnerabilities (`657` packages); `0` `.map` files across `60` static assets; `13/13` sensitive path probes blocked (`404`) |
| **Edge WAF & MFA Policies** | Managed infra settings external to app code | **Manual Config Available** | Optional Vercel Firewall / Attack Challenge Mode, Cloudflare WAF/Turnstile (if proxied), and `ADMIN_TOTP_SECRET` 2FA setup documented in `SECURITY_DEPLOYMENT_GUIDE.md` |

---

## 3. Functional, UI, & SEO Preservation Confirmation

- **Design & Features Untouched:** All existing Telugu/English UI controls, hero circular banner carousel, marquee ticker, Dec 27 Maha Dharna poll, 2x2 pillar showcase, government welfare schemes, FAQ accordion, footer columns, and NavaVeera Technologies credit remain identical visually and functionally.
- **Browser Check (`http://127.0.0.1:3099`):** `0` console errors, `0` CSP violations, `0` failed network requests (`>= 400`), `0` horizontal mobile overflow on `390x844` (`383.33px <= 390px`), `/admin` redirected cleanly to `/admin-login`, and `/robots.txt`, `/sitemap.xml`, and `/page-sitemap.xml` all returned HTTP `200`.
