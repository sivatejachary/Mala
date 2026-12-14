# Anti-Cloning, Source Code Protection & AI Bot Control Report

**Target:** `https://www.malamahanadu.org/` (Commit `13c7ceb`, `dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG`)  
**Audit Date:** `2026-12-14`

---

## 1. Realistic Security Guarantees & Transparency

Public HTML, CSS, client-side JavaScript, and visible images sent to a user's web browser can always be inspected or saved by a determined human with a browser. No fake anti-debugging tricks, `devtools` disable loops, or broken right-click scripts were added. Instead, layered server-side, build-time, and edge protections make unauthorized bulk cloning, scraping, source reconstruction, and asset hotlinking substantially harder while keeping Google SEO, accessibility, and genuine user performance intact.

---

## 2. Verification Matrix (DevTools, Bundles, Edge & Anti-Scraping)

| Control | Implementation | Verification Method | Status | Observed Evidence |
| --- | --- | --- | --- | --- |
| **Disable Public Source Maps** | `productionBrowserSourceMaps: false` in `next.config.ts`; `protectedSourcemaps: true` on Vercel; `*.map` blocked in `src/proxy.ts` & `vercel.json` | Live Chromium DevTools scan + direct probe on `https://www.malamahanadu.org/` | **`PASS`** | `22 / 22` loaded `_next/static/chunks/*.js` bundles had `0` `sourceMappingURL` links; `GET /_next/static/chunks/0ovnoapwfeapn.js.map` returned **`403`**; `.next/static/` filesystem scan had **`0`** `.map` files. |
| **Minified Production Bundles & Console Stripping** | Next.js Turbopack minification; `compiler.removeConsole` (`exclude: ["error", "warn"]`); `poweredByHeader: false` | Live network/source inspection of `22/22` JS chunks | **`PASS`** | All `22` client `.js` chunks delivered as 1-line minified bundles; `x-powered-by` absent across all endpoints. |
| **Zero Secret / Internal Logic Exposure** | Server-only modules (`src/lib/server/*`); zero `NEXT_PUBLIC_` secrets; SSR + private API isolation | Live HTML + JS bundle regex scan + staging scan | **`PASS`** | `0` hits across HTML and `22/22` JS bundles for DB URIs, Cloudinary secrets, TOTP secrets, or passwords. |
| **AI Training Crawler Restrictions** | Disallow rules in `/robots.txt` (`src/app/robots.ts`) + active HTTP `403` enforcement in `src/proxy.ts` + edge `mitigate: deny` in `vercel.json` | Staging requests + live `/robots.txt` inspection | **`PASS`** | Blocks `GPTBot`, `ChatGPT-User`, `CCBot`, `Google-Extended`, `ClaudeBot`, `anthropic-ai`, `Bytespider`, `Amazonbot`, `Omgilibot`, `PerplexityBot`, `Meta-ExternalAgent`, `Diffbot` (`403` in staging); live `/robots.txt` returns `200` (`810` bytes). |
| **Approved Search Engines Preserved** | Explicit allowlist (`Googlebot`, `Google-InspectionTool`, `Bingbot`, `AdsBot-Google`, social unfurlers) | Staging request with `Googlebot/2.1` + live sitemap/canonical check | **`PASS`** | `Googlebot/2.1` receives `200` on `/`; canonical URL `<link rel="canonical" href="https://www.malamahanadu.org">` and NGO JSON-LD intact. |
| **Scanner / Site-Cloner Blocking** | Active edge & proxy blocking for `HTTrack`, `WebCopier`, `Teleport`, `SiteGrabber`, `Scrapy`, `sqlmap`, `nikto`, `nuclei`, `ffuf`, `gobuster`, `masscan` | Staging request (`HTTrack/3.0`) + live edge `GET /.env` & `/.git/config` | **`PASS`** | Staging `HTTrack/3.0` returned `403`; live `GET /.env` & `GET /.git/config` returned `403 x-vercel-mitigated: deny`. |
| **Private File Signing & Upload Sandbox** | HMAC-SHA256 `?exp=&sig=` verification on `priv-*` uploads; `Content-Security-Policy: default-src 'none'; sandbox` on `/api/uploads/[filename]` | Staging & code verification (`src/app/api/uploads/[filename]/route.ts`) | **`PASS`** | Unsigned private access returns `401`; non-CSP static upload endpoints sandbox execution cleanly. |
| **Hotlink Protection** | `sec-fetch-site: cross-site` + strict project domain referrer validation in `src/proxy.ts` and `/api/uploads/[filename]` | Staging cross-site request from `random-clone.vercel.app` | **`PASS`** | Rejected with HTTP `403 Forbidden` (previous wildcard `.vercel.app` match narrowed strictly to `mala-nu.vercel.app` and `mala-*-shiva-s-projects27.vercel.app`). |
| **Direct Deployment URL Isolation** | `ssoProtection: all_except_custom_domains` on Vercel + `308` canonical redirect from `mala-nu.vercel.app` -> `https://www.malamahanadu.org/` | Live Chromium test of `mala-nu.vercel.app` & `mala-a8a0vc71k-shiva-s-projects27.vercel.app` | **`PASS`** | `mala-nu.vercel.app` redirected to `https://www.malamahanadu.org/`; `mala-a8a0vc71k-...vercel.app` blocked by `https://vercel.com/login` Vercel SSO gate. |
| **Ownership & Copyright Metadata** | Copyright notice and ownership metadata in `src/app/layout.tsx` (`copyright`, `content-owner`, `Schema.org NGO`) | Live `/` HTML metadata check | **`PASS`** | Ownership & copyright meta present cleanly. |
