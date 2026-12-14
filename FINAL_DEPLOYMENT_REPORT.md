# Final Deployment, Performance, SEO & Rollback Report

**Production URL:** `https://www.malamahanadu.org/`  
**Latest Verified Production Deployment:** `dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG` (`13c7ceb6891dd46177d120270a2a1856ad363624`, `READY`, built `2026-12-14`)  
**Previous Safe Hardened Deployment:** `dpl_H1fuoE8rLtw6J3wzgqEFzduLEGqe` (`551460b`, `READY`)  
**Team / Project:** `shiva-s-projects27` (`team_pTwN6fvbLeMxRgMYI5pTppx1`) / `mala` (`prj_ZEAbolUn0S7gvTixvvTyWVqYIzCX`)

---

## 1. Region, Pooling, Caching & Latency Summary

- **Vercel Function Execution Region:** `iad1` (`regions: ["iad1"]`; edge PoP routing `bom1 -> iad1` via `x-vercel-id`).
- **PostgreSQL Pool (`src/lib/server/db.ts`):** `max: 5` (configurable up to `10`), `idleTimeoutMillis: 10_000`, `connectionTimeoutMillis: 8_000`, `statement_timeout: 10_000`, `keepAlive: true`, SSL `rejectUnauthorized: true`, single retry on transient socket drop, single-CTE `fetchPublicBootstrapFromDb()` (`~13.6 KB` public JSON payload).
- **Observed Live Production Latency (`dpl_5JyMxx7...`, `dpl_H1fuoE8r...`, & `dpl_4StSBKrb...`):**
  - `GET /api/public-bootstrap`: `560–663 ms` edge `x-vercel-cache: HIT`, `cache-control: public` (compared against pre-optimization `5,194 ms` cold `/api/bootstrap`).
  - `GET /api/health` (unauthenticated): optimized to execute lightweight `checkDatabaseHealth()` (`SELECT 1`) instead of 5 count queries (`121 ms` staging; `913 ms` warm remote US-East lambda from India).
  - `GET /.env` (Edge WAF deny): `558 ms`, `403 x-vercel-mitigated: deny` (served directly at `bom1` Mumbai edge without lambda invocation).
  - `GET /page-sitemap.xml`: `821 ms`, `200`, `x-vercel-cache: PRERENDER`, `s-maxage=3600`.
- **Private Data Cache Isolation:** `GET /api/members`, `GET /api/donations`, `GET /api/complaints`, `GET /api/auth/session`, `/admin/*`, and `/admin-login` all emit `Cache-Control: private, no-store, max-age=0` (`PASS`).

---

## 2. Environment Isolation & Preview Protection

| Control | State | Verification |
| --- | --- | --- |
| Production vs Preview `SESSION_SECRET` isolation | **Configured (`PASS`)** | Separate encrypted keys (`rkNPtILmo4xNvhOf` on `production`; `b0dGM3G9vLD4m9sV` on `preview,development`). |
| Vercel Authentication (`ssoProtection`) | **Enabled (`all_except_custom_domains`, `PASS`)** | Direct URL `https://mala-a8a0vc71k-shiva-s-projects27.vercel.app/` redirected to `https://vercel.com/login?next=%2Fsso-api...`. |
| Default `.vercel.app` alias redirect | **Active (`308`, `PASS`)** | `https://mala-nu.vercel.app/` redirected canonically to `https://www.malamahanadu.org/`. |
| Protected Source Maps & Directory Listing | **Enabled (`PASS`)** | `protectedSourcemaps: true`, `directoryListing: false` applied via `update_project`; `.js.map` probe returned `403`. |

---

## 3. SEO & Google Search Console Verification

| Check | Status | Observed Live Result |
| --- | --- | --- |
| `/sitemap.xml` | **`PASS`** | HTTP `200`, `application/xml`, valid `<urlset>` (`5,972` chars). |
| `/page-sitemap.xml` | **`PASS`** | HTTP `200`, `application/xml; charset=utf-8`, `x-vercel-cache: PRERENDER`, valid `<urlset>` (`5,950` chars). |
| `/robots.txt` | **`PASS`** | HTTP `200`, `Allow: /` (`Googlebot`/`Bingbot`), blocks `/api/`, `/admin/`, `/admin-login`, `/data/`, and AI training bots; advertises both sitemaps. |
| Canonical URLs, JSON-LD & `noindex` | **`PASS`** | `/` emits `<link rel="canonical" href="https://www.malamahanadu.org">` and NGO JSON-LD; `/admin-login` emits `noindex, nofollow` + `X-Robots-Tag: noindex, nofollow`. |
| Google Search Console Sitemap Resubmission | **`OWNER ACTION REQUIRED`** | No GSC MCP/OAuth integration exists in this environment. Log in to `https://search.google.com/search-console`, select `malamahanadu.org` -> **Indexing -> Sitemaps**, submit `https://www.malamahanadu.org/sitemap.xml` and `https://www.malamahanadu.org/page-sitemap.xml`, and optionally **Request Indexing** for `https://www.malamahanadu.org/`. |

---

## 4. Safe Rollback Plan (Never Restoring Compromised Secrets)

1. **Application Code Rollback:** Only promote/roll back between verified hardened deployments (`dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG` [`13c7ceb`] or `dpl_H1fuoE8rLtw6J3wzgqEFzduLEGqe` [`551460b`], both marked `isRollbackCandidate: true`). Do **not** roll back to pre-audit deployments (`<= 225fc56` or earlier).
2. **Credential Safety During Rollback:** Because environment variables in Vercel live at the project environment level rather than inside Git commits, rolling back deployment code between `13c7ceb` and `551460b` **never** restores old `CLOUDINARY_API_SECRET`, old `DATABASE_URL`, or `v1` `SESSION_SECRET` / `ADMIN_PASSWORD_HASH`.
3. **Instant Session Kill Switch:** Increment `ADMIN_SESSION_VERSION` (`2` -> `3`) in Vercel and `UPDATE admin_users SET session_version = session_version + 1` in PostgreSQL to invalidate every active admin cookie worldwide within seconds, then redeploy cleanly.
4. **Incident Escalation:** If an active volumetric attack targets forms/APIs before Dashboard Firewall rules are published, toggle **Vercel Attack Challenge Mode** on in Vercel Dashboard -> Firewall.
