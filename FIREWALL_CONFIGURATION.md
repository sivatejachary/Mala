# Firewall & Edge Security Configuration Report

**Target Domain:** `https://www.malamahanadu.org/`  
**Vercel Project:** `mala` (`prj_ZEAbolUn0S7gvTixvvTyWVqYIzCX`)  
**Audit Date:** `2026-12-14`

---

## 1. Implemented & Verified Platform + Application Protections

| Layer | Control | Implementation | Observed Status | Evidence |
| --- | --- | --- | --- | --- |
| **Platform DDoS** | L3 / L4 / L7 DDoS Mitigation | Enabled automatically on Vercel Hobby/all plans | **`PASS`** | Vercel active network mitigation (`get_active_attack_status`: `anomalies: []`). |
| **Edge WAF (`vercel.json`)** | Block exploit & secret path probes (`/.env`, `/.git`, `/wp-admin`, `/wp-login.php`, `/phpmyadmin`, backups `.sql`/`.db`/`.bak`/`.map`/`.pem`) | Declarative `routes` with `mitigate: { action: "deny" }` in [vercel.json](file:///c:/Users/dell/Downloads/mala/vercel.json) | **`PASS`** | Live verified `GET /.env` -> `403`, `x-vercel-mitigated: deny`, `bom1` edge (`558ms`); `GET /.git/config` -> `403`, `x-vercel-mitigated: deny`. |
| **Edge WAF (`vercel.json`)** | Block AI crawlers, cloning software & scanners (`GPTBot`, `CCBot`, `ClaudeBot`, `Bytespider`, `PerplexityBot`, `HTTrack`, `sqlmap`, `nikto`, `scrapy`, etc.) while exempting `Googlebot` / `Bingbot` | Declarative `has` + `missing` header matchers + `mitigate: { action: "deny" }` in [vercel.json](file:///c:/Users/dell/Downloads/mala/vercel.json) | **`PASS`** (UA-based edge deny verified in code & proxy; UA spoofing note applies) | Staging verified `GPTBot/1.0` & `HTTrack/3.0` -> `403`, `Googlebot/2.1` -> `200` on `/`. |
| **Edge Canonical Routing** | Eliminate direct `mala-nu.vercel.app` bypass | `308` permanent redirect in [vercel.json](file:///c:/Users/dell/Downloads/mala/vercel.json) & [src/proxy.ts](file:///c:/Users/dell/Downloads/mala/src/proxy.ts) | **`PASS`** | Live Chromium navigation to `https://mala-nu.vercel.app/` resolved to `https://www.malamahanadu.org/` (`200`). |
| **Deployment Protection** | Protect preview & direct `.vercel.app` URLs | Vercel Authentication (`ssoProtection: all_except_custom_domains`), `protectedSourcemaps: true`, `directoryListing: false` | **`PASS`** | Live navigation to `https://mala-a8a0vc71k-shiva-s-projects27.vercel.app/` redirected to `https://vercel.com/login?next=%2Fsso-api...`. |
| **App Edge Middleware** | Request burst throttling, hotlink blocking, `/admin/*` session guard, HSTS & `noindex` headers | `src/proxy.ts` + `next.config.ts` | **`PASS`** | Staging verified `/.js.map` (`403` live), `/PRODUCTION_READINESS.md` (`404`), cross-site hotlinks (`403`), `/admin/dashboard` unauth (`307`). |
| **PostgreSQL Rate Limiting** | Persistent brute-force lockout & endpoint throttling | `src/lib/server/rate-limit.ts` (`rate_limits` table) across `/api/auth/login`, `/api/members`, `/api/complaints`, `/api/donations`, `/api/track`, `/api/poll`, `/api/upload`, `/api/members/verify/[id]` | **`PASS`** | Staging verified `429` + `Retry-After` on OTP brute force (4 attempts) and poll stuffing. |

---

## 2. Vercel Firewall API Permission Limitation & Manual Dashboard Steps

Attempting to configure project-level custom rate-limit rules and managed Bot Protection via the authenticated `vercel-plugin_vercel` MCP integration (`PUT /v1/security/firewall/config` and `PATCH /v1/security/firewall/config`) returned:

- **Observed Error:** `403 forbidden — You don't have permission to update the seawall config.`
- **`get_firewall_config(active)` State:** `configured: false` ("default firewall applies").

### **`OWNER ACTION REQUIRED`** — Configure Vercel Dashboard Firewall (`https://vercel.com/shiva-s-projects27/mala/firewall`)

Without adding paid upgrades (staying within the free Hobby plan allowance — automatic DDoS, up to 3 custom rules, Bot Protection, and Attack Challenge Mode):

1. **Managed Rule — Bot Protection (Start in Monitoring Mode First):**
   - Enable **Bot Protection** set to **`Log`** for 24–48 hours while checking Firewall Traffic logs to ensure zero false positives on legitimate mobile users or `Googlebot`/`Bingbot`, then switch to **`Challenge`**.
2. **Custom Rule 1 — Login Brute-Force Rate Limit (Monitoring -> Enforce):**
   - **Condition:** `Request Path` starts with `/api/auth/` AND `Method` equals `POST`
   - **Action:** `Rate Limit` -> Window `60s`, Requests `20`, Key `IP Address`, Action `Rate Limit (429)` *(or start with `Log` first)*.
3. **Custom Rule 2 — Public Submission & API Rate Limit:**
   - **Condition:** `Request Path` starts with `/api/` AND `Request Path` does not start with `/api/uploads/` AND `Request Path` does not equal `/api/donations/webhook`
   - **Action:** `Rate Limit` -> Window `60s`, Requests `120`, Key `IP Address`, Action `Rate Limit (429)`.
4. **Custom Rule 3 — Exploit & AI/Cloner Edge Block:**
   - Already mirrored declaratively inside [vercel.json](file:///c:/Users/dell/Downloads/mala/vercel.json) (returns edge `403 x-vercel-mitigated: deny`).
5. **Attack Challenge Mode:**
   - Keep **off** during normal traffic; enable immediately for `1h`–`24h` inside **Vercel Firewall** if an active L7 surge targets forms or APIs (verified search bots like `Googlebot` and `Bingbot` bypass Attack Challenge Mode automatically).
6. **Optional Free-Tier Cloudflare WAF Proxy:**
   - If Cloudflare DNS/Proxy (`Full Strict` SSL + Bot Fight Mode + Turnstile) is placed in front later, verify **Vercel Verified Proxy** / preserve `Googlebot`, `Bingbot`, and payment webhook IPs before toggling proxy mode. Do not stack unverified proxies in front of Vercel.
