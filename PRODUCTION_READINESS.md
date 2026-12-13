# Production Readiness, Secret Rotation & Deployment Checklist — Mala Mahanadu Portal

> [!CAUTION]
> **CRITICAL MANUAL ACTIONS BEFORE DECLARING FULL PRODUCTION CUTOVER:** Code-level hardening, performance optimization, and staging verification are complete, **but live infrastructure secret rotation and Vercel/Google Console configurations require immediate owner execution**.

---

## 1. Immediate Secret Rotation Guide (Cloudinary + PostgreSQL + Admin 2FA)

Because historical commit `c8fae34` exposed a PostgreSQL URI in `.env.example` and `CLOUDINARY_API_SECRET` was entered in earlier setup context:

### Step A: Rotate Cloudinary API Secret (`mxfoboyl`)
1. Log in to **Cloudinary Console** (`https://console.cloudinary.com/`) and switch to cloud **`mxfoboyl`**.
2. Go to **Settings (gear icon) -> Access Keys (or Security -> API Keys)**.
3. Click **Generate New API Key** (recommended so zero downtime occurs during swap) OR regenerate the existing secret.
4. Copy the new `API Key` and `API Secret` (never commit them or paste `***` placeholders).
5. Update `.env.local` locally AND update **Vercel Project Settings -> Environment Variables** (`Production` + `Preview`):
   - `CLOUDINARY_CLOUD_NAME=mxfoboyl`
   - `CLOUDINARY_API_KEY=<new_api_key>`
   - `CLOUDINARY_API_SECRET=<new_api_secret>`
   - Remove or update `CLOUDINARY_URL` cleanly so stale credentials do not override discrete keys (`readCloudinaryConfig` reads `CLOUDINARY_URL` first if set!).
6. Trigger a clean Vercel production deployment and confirm uploading a test image via `/admin/gallery` works (`storage: "cloudinary"`).
7. **ONLY AFTER verifying the new key works on Vercel**, return to Cloudinary Console -> **API Keys** and **Disable / Delete** the old compromised API key/secret (`816225761743347`).

### Step B: Rotate PostgreSQL Password (`db.prisma.io`)
1. Open your **Prisma Postgres / Database Console**, rotate/reset the database password on the `postgres` role (requiring TLS `sslmode=verify-full` or `sslmode=require`).
2. Update `DATABASE_URL` in **Vercel Environment Variables** (`Production` + `Preview`) and local `.env.local`.
3. Optionally purge commit `c8fae34` from GitHub history (`git filter-repo` / BFG Repo-Cleaner) and force-push rewritten history if repository collaborators/cloners exist.

### Step C: Enable Production Admin Password Hash, TOTP MFA & Single-Use Recovery Codes
Run once locally:
```bash
node scripts/setup-admin-secrets.mjs --with-mfa
```
Set every generated variable in **Vercel Project Settings -> Environment Variables** (`Production` + `Preview`):

| Env Variable | Purpose | Status |
| --- | --- | --- |
| `ADMIN_USERNAME` | Administrator username | Set cleanly |
| `ADMIN_PASSWORD_HASH` | Fresh `scrypt$...` password hash | Mandatory (`503` if unset) |
| `SESSION_SECRET` | `>= 32`-byte hex key for fail-closed `/admin/*` proxy & cookie HMAC + private asset URL signing | Mandatory |
| `ADMIN_TOTP_SECRET` | Base32 2FA secret (scan `otpauth://` URI in Google Authenticator / Authy) | Strongly Recommended |
| `ADMIN_RECOVERY_CODES_HASHES` | Comma-separated SHA-256 digests of 8 single-use `XXXX-XXXX-XXXX` backup recovery codes (save plaintext list offline!) | Strongly Recommended |
| `ADMIN_SESSION_VERSION` | `1` (increment anytime to revoke all active sessions immediately) | Set cleanly |
| `NEXT_PUBLIC_SITE_URL` | `https://www.malamahanadu.org` | Set cleanly |

---

## 2. Vercel & Database Region Compatibility Note

- **Current Observed Topology:** Live Vercel `x-vercel-id: bom1::iad1::...` routes edge traffic via Mumbai (`bom1`) and executes Serverless Functions in **`iad1` (Washington DC, US East)** talking to `db.prisma.io:5432` (Postgres 17.2).
- **What Changed:** Single-CTE SQL (`queryFast`), `pool` keepalive/sizing (`max: 5`), 7 added indexes, `88.7%` smaller bootstrap payload (`20,703` bytes), Next.js `unstable_cache`, and public CDN-cached `/api/public-bootstrap` (`s-maxage=30, stale-while-revalidate=120`) remove the cross-ocean bottleneck for public visitors in India and reduce cold function Postgres handshakes from 5+1 down to 1 single CTE.
- **Region Check:** Keep `Function Region` aligned in the same continent/region as your Prisma Postgres database (`iad1` if DB is in US East, OR migrate Postgres closer to Mumbai `bom1` + switch Vercel Function Region to `bom1` for lowest write latency). Re-verify `vercel-plugin` project config once authenticated.

---

## 3. Infrastructure & Cloudflare WAF / Turnstile Recommendations

- **Vercel Firewall:** Enable **Attack Challenge Mode** and rate-limit rules under Vercel Dashboard -> Security -> Firewall.
- **Cloudflare Proxy (Optional Free Tier):** DNS currently points directly to Vercel (`*.vercel-dns-*.com`). Placing Cloudflare WAF in front with **Full (Strict)** TLS enables Bot Fight Mode and selective adaptive Turnstile challenges on `/membership`, `/complaints`, and `/donations` while exempting `Googlebot` and `Bingbot`.

---

## 4. SEO & Google Search Console Checklist

1. Verified `/robots.txt` allows `Googlebot` & `Bingbot`, disallows AI training bots (`GPTBot`, `CCBot`, `ClaudeBot`, `Google-Extended`, `Bytespider`, `PerplexityBot`), and advertises both sitemaps.
2. Verified all public routes emit self-referencing `<link rel="canonical">` (`https://www.malamahanadu.org/...`), bilingual metadata, valid Schema.org JSON-LD (`NGO`, `WebSite`, `FAQPage`), while `/admin*`, `/admin-login`, `/verify/[memberId]`, and `/api/*` emit `noindex, nofollow`.
3. **Resubmit Sitemaps in Google Search Console (`https://search.google.com/search-console`):**
   - Select property `malamahanadu.org` -> **Indexing -> Sitemaps**.
   - Submit **`https://www.malamahanadu.org/sitemap.xml`** and **`https://www.malamahanadu.org/page-sitemap.xml`** (both dynamically serve `HTTP 200 application/xml`).
   - Use **URL Inspection -> Request Indexing** on `https://www.malamahanadu.org/` if needed.

---

## 5. Production Readiness Sign-Off

| Gate | Status | Evidence |
| --- | --- | --- |
| Build, Lint, TypeScript Strict | **Ready** | `npm run check`: `0` errors (`31` static routes built) |
| Dependencies & Static Bundles | **Ready** | `npm audit`: `0` vulns (`657` deps); `0` `.map` files; `0` bundle secrets |
| API Security & Write-Op QA | **Ready** | Full isolated `staging_audit` suite passed; `0` prod DB mutations |
| Desktop, Tablet, Mobile & Empty-State QA | **Ready** | `1440x900`, `768x1024`, `390x844` verified (`0` console/CSP/overflow errors) |
| Live Infrastructure Secret Rotation & Env Setup | **Owner Action Required** | Rotate Cloudinary + Postgres + set `ADMIN_TOTP_SECRET` / `ADMIN_RECOVERY_CODES_HASHES` / `SESSION_SECRET` on Vercel, then redeploy & re-verify live headers |
