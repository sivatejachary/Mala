# Anti-Cloning & AI Scraping Protection Report

**Objective:** Deter unauthorized site cloning, bulk API scraping, media hotlinking, frontend source reconstruction, and AI training crawlers while preserving fast UX, assistive technologies, and Google/Bing indexing.

---

## 1. Application-Layer Protections Implemented

| Layer | File / Mechanism | Protection Behavior | SEO & Genuine User Impact |
| --- | --- | --- | --- |
| **Production Build Obfuscation & Source Hiding** | `next.config.ts` (`productionBrowserSourceMaps: false`, `compiler.removeConsole`, `poweredByHeader: false`) | Disables `.js.map` / `.css.map` emission (`0` maps across `60` static assets), strips runtime `console.log` calls, and removes `X-Powered-By`. Inspector tools expose only minified production Webpack/Turbopack chunks (`39` JS chunks) with zero readable TS/JSX comments or internal paths. No fake DevTools-blocking hacks are used. | Zero impact on browser accessibility, performance, or rendering. |
| **Repository & Config Probe Shield** | `src/proxy.ts` (`SENSITIVE_PATH_PATTERNS`) | Returns `404` + `X-Robots-Tag: noindex, nofollow` for `.env*`, `.git*`, `SECURITY*.md`, `VULNERABILITIES_REPORT.md`, `ANTI_CLONING_REPORT.md`, `AGENTS.md`, `README.md`, `package.json`, `next.config.ts`, `Dockerfile*`, `eslint.config.*`, `tsconfig*.json`, `/backups/`, `/data/`, `/scripts/`, `*.sql`, `*.map`, and `/wp-admin*`. | None (`robots.txt`, `/sitemap.xml`, and `/page-sitemap.xml` excluded). |
| **Scanner & Site-Cloner Rejection** | `src/proxy.ts` (`SCANNER_OR_CLONER_UA_RE`) | Returns `403 Forbidden` & emits `SCRAPING_BOT_BLOCKED` alerts for `HTTrack`, `WebCopier`, `Teleport`, `Offline Explorer`, `SiteGrabber`, `BlackWidow`, `Scrapy`, `sqlmap`, `nikto`, `gobuster`, `ffuf`, `nuclei`, `masscan`, `zgrab`, etc. | Explicitly allowlists `Googlebot`, `Google-InspectionTool`, `AdsBot-Google`, `Bingbot`, `DuckDuckBot`, `Applebot`, and social previewers before filtering. |
| **Dual Sliding Burst Throttle** | `src/proxy.ts` (`checkEdgeBurstLimit`) | Tracks hashed trusted client IPs (`extractClientIp` prioritizing `x-vercel-forwarded-for`): allows `300` page requests / `10s` and `60` API requests / `10s` (excluding `/api/uploads/*`), enforcing temporary `15s` cooldown (`429` + `Retry-After`) without permanent IP bans. | Verified `100` concurrent `GET /` page loads = `0` `429`s (`391ms`); `70` concurrent API polls triggered `429` cleanly after `60` allowed requests (`201ms`). |
| **Media Hotlink & Frame Embed Controls** | `src/proxy.ts`, `/api/uploads/[filename]/route.ts`, `next.config.ts` | Blocks non-navigation `Sec-Fetch-Site: cross-site` image/video hotlinks on `/images/*`, `/videos/*`, `/sites/*`, and `/api/uploads/*` unless coming from an allowlisted referrer (`malamahanadu.org`, `.vercel.app`, Google/Bing/WhatsApp/Facebook/X). Emits `CORP: same-site`, `X-Frame-Options: SAMEORIGIN`, and `frame-ancestors 'self'`. | Preserves social share link cards, Google Image indexing, and native Cloudinary/portal rendering. |
| **AI Crawler Disallow & Copyright Controls** | `src/app/robots.ts` & `src/app/layout.tsx` | Blocks `GPTBot`, `ChatGPT-User`, `CCBot`, `Google-Extended`, `ClaudeBot`, `anthropic-ai`, `Bytespider`, `Amazonbot`, `Omgilibot`, `FacebookBot`, and `PerplexityBot` via `robots.txt` (`Allow: /` for `Googlebot` & `Bingbot`); adds copyright & ownership metadata tags. | Preserves Google/Bing crawling and dual sitemap indexing (`/sitemap.xml` & `/page-sitemap.xml`). |
| **Server-Side Logic & Data Isolation** | `src/app/api/**` & PostgreSQL repositories | PII tables (`members`, `donations`, `complaints`), admin telemetry, and CMS mutations stay server-side behind `HttpOnly` auth cookies; unauthenticated callers only receive minimal verification/bootstrap fields (zero Aadhaar/phone leaks). | Zero disruption to public portals. |

---

## 2. Infrastructure / Optional Controls External to Application Code

1. **Vercel Firewall / Attack Challenge Mode:** Recommended in Vercel Project -> Security for CDN-level DDoS & credential-stuffing mitigation ahead of Next.js invocation.
2. **Cloudflare WAF + Adaptive Turnstile (Optional DNS Front):** Currently DNS terminates directly at Vercel (`*.vercel-dns-*.com`). Placing Cloudflare WAF in front with Full (Strict) TLS enables Bot Fight Mode and selective adaptive Turnstile challenges on high-value public forms (`/membership`, `/complaints`, `/donations`) without blocking Googlebot/Bingbot.
3. **Signed Private Object URLs:** Gallery & banner media delivered via public CDN (`mxfoboyl`) are intentionally public assets protected by hotlink & CORP policies. Future confidential identity/certificate uploads should be routed to authenticated private object storage with short-lived signed URLs.

---

## 3. Verified Enforcement Evidence

- Verified `0` `.map` files and `0` leaked secret patterns across `60` static files (`39` JS chunks) in `.next/static`.
- Verified `13/13` sensitive paths (`/SECURITY_AUDIT.md`, `/.env`, `/.git/config`, `/AGENTS.md`, `/backups/test.sql`, etc.) returned `404`.
- Verified `HTTrack 3.0x`, `sqlmap/1.7`, and `Scrapy/2.11` received `403`, while `Googlebot/2.1`, `/robots.txt`, `/sitemap.xml`, and `/page-sitemap.xml` all returned `200`.
- Verified cross-site hotlinks (`Referer: https://evil-cloner.example/`) on `/images/logo.jpg` and `/api/uploads/...` returned `403`.
- Verified `100` rapid page hits returned `0` `429`s (`391ms`), whereas `70` concurrent API requests allowed `60` and throttled `10` (`429`) within `201ms`.
