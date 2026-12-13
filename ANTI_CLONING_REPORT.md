# Anti-Cloning & AI Scraping Protection Report

**Objective:** Deter automated website mirroring, bulk asset scraping, media hotlinking, source reconstruction, and unauthorized AI dataset harvesting while preserving seamless user experience and Google/Bing search indexing.

---

## 1. Controls Implemented in Application Code

| Protection Layer | Implementation | Target & Behavior | Legitimate Traffic / SEO Impact |
| --- | --- | --- | --- |
| **Frontend Source & Map Hiding** | `next.config.ts` (`productionBrowserSourceMaps: false`, `compiler.removeConsole` in prod, `poweredByHeader: false`) | Disables `.js.map` / `.css.map` emission, strips `console.log`, and hides Next/Express stack headers. Browser DevTools sees only minified/bundled production chunks. | Zero functional impact; preserves clean standard React runtime without destructive anti-DevTools scripts. |
| **Sensitive File & Map Blocking** | `src/proxy.ts` (`SENSITIVE_PATH_PATTERNS`) | Blocks requests matching `/.env*`, `/.git*`, `/data/*`, `/docs/*`, `/scripts/*`, `/package.json`, `*.sqlite*`, `*.sql`, `*.bak`, `*.log`, `*.map`, `/wp-admin`, `/wp-login.php` with `404` + `X-Robots-Tag: noindex, nofollow`. | None (`sitemap.xml`, `page-sitemap.xml`, `robots.txt`, and public assets remain unaffected). |
| **Scanner & Bulk Cloner UA Blocking** | `src/proxy.ts` (`SCANNER_OR_CLONER_UA_RE`) | Returns `403 Forbidden` & logs `SCRAPING_BOT_BLOCKED` for site-cloners & scanners (`HTTrack`, `WebCopier`, `Teleport`, `Offline Explorer`, `SiteGrabber`, `BlackWidow`, `Scrapy`, `sqlmap`, `nikto`, `gobuster`, `ffuf`, `nuclei`, `masscan`, `zgrab`, etc.). | Explicitly allowlists `Googlebot`, `Googlebot-Image`, `Google-InspectionTool`, `Bingbot`, `DuckDuckBot`, `Applebot`, WhatsApp/Facebook/Twitter link previews before filtering. |
| **Dual Anti-Scraping Burst Throttle** | `src/proxy.ts` (`checkEdgeBurstLimit`) | Enforces IP-hashed sliding window (`300` dynamic requests/`10s` on pages; `60` requests/`10s` on `/api/*`, excluding `/api/uploads/*`) returning `429` + `Retry-After: 15s`. | Allows rapid normal multi-tab & Next.js `<Link prefetch>` browsing (`100` rapid sequential subpage loads = `0` HTTP `429`s), while throttling automated API harvesting at request `#61`. |
| **Hotlink & Embed Protection** | `src/proxy.ts`, `src/app/api/uploads/[filename]/route.ts`, `next.config.ts` | Blocks `Sec-Fetch-Site: cross-site` non-navigation hotlinks targeting `/images/*`, `/videos/*`, `/sites/*`, and `/api/uploads/*` unless `Referer` is allowlisted (`malamahanadu.org`, `.vercel.app`, Google/Bing/social previews). Sets `Cross-Origin-Resource-Policy: same-site`, `X-Frame-Options: SAMEORIGIN`, and CSP `frame-ancestors 'self'`. | Preserves social link previews (`WhatsApp`, `Facebook`, `X/Twitter`), Google Image indexing, and direct portal browsing. |
| **AI Crawler & Content Controls** | `src/app/robots.ts` & `src/app/layout.tsx` | Adds explicit `Disallow: /` directives for `GPTBot`, `ChatGPT-User`, `CCBot`, `Google-Extended`, `ClaudeBot`, `anthropic-ai`, `Bytespider`, `Amazonbot`, `Omgilibot`, `FacebookBot`, and `PerplexityBot`. Embeds `<meta name="copyright">` ownership tags. | Keeps `Googlebot` and `Bingbot` fully open (`Allow: /` + both `sitemap.xml` and `page-sitemap.xml`). |
| **Server-Side Logic & Data Gate** | `src/app/api/**` | Moves PII datasets (`members`, `complaints`, `donations`), admin telemetry (`/api/admin/security`, `/api/stats`), and mutation logic exclusively behind authenticated `HttpOnly` server APIs; removes demo/admin token leakage from client storage. | Preserves full public services cleanly. |

---

## 2. Controls Requiring Edge / Infrastructure Configuration (Not in Application Code)

1. **Cloudflare WAF / Turnstile Challenge (Optional Free/Pro Layer):** If DNS or proxy traffic is routed through Cloudflare in front of Vercel, enable Bot Fight Mode / Managed Rules and attach adaptive Turnstile challenges selectively to high-abuse endpoints (`POST /api/members`, `/api/complaints`, `/api/donations`). Currently the site routes directly to Vercel (`*.vercel-dns-*.com`) without a Cloudflare proxy in front.
2. **Vercel Attack Challenge Mode / Firewall:** Enable Vercel Firewall / Attack Challenge Mode in Project Settings -> Security for DDoS or credential-stuffing spikes at the CDN edge before Next.js invocation.
3. **Signed Private Object URLs:** Uploaded media under `/api/uploads/[filename]` is intentionally public for gallery/banner rendering (protected by CORP + hotlink checks); if private user identity documents are added in the future, move them to private object storage (e.g., Vercel Blob / S3) served via short-lived signed URLs.

---

## 3. Verification Summary

- Verified `0` `.js.map` / `.css.map` source maps and `0` sensitive string leaks across `60` `.next/static` production assets.
- Verified `Googlebot` UA receives `200 OK` on `/`, while `HTTrack/3.0`, `Scrapy/2.11`, and `sqlmap/1.8` receive `403`.
- Verified cross-site image hotlink with `Referer: https://pirate-clone.example/steal` returns `403`, while `https://www.malamahanadu.org/` returns `200`.
- Verified `100` rapid page navigations = `0` HTTP `429`s, whereas isolated rapid API polling hit `429` at request `#61`.
- Verified live `/robots.txt`, `/sitemap.xml`, and `/page-sitemap.xml` all serve cleanly without harming SEO.
