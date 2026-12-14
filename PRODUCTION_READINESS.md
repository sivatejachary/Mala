# Final Production Readiness Checklist — Mala Mahanadu Portal

**Assessment Target:** `https://www.malamahanadu.org/` (Vercel project `mala` / `prj_ZEAbolUn0S7gvTixvvTyWVqYIzCX`, commit `13c7ceb`, deployment `dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG`)  
**Assessment Date:** `2026-12-14`

> [!CAUTION]
> **OVERALL CUTOVER VERDICT: CONDITIONALLY HARDENED — `OWNER ACTION REQUIRED` ON LIVE CREDENTIALS, MFA ENROLLMENT, WAFS & GOOGLE SEARCH CONSOLE**
>
> All repository security hardening, mandatory production MFA replay locks, atomic recovery-code concurrency guards, membership PII minimization, signed payment webhook verification, poll anti-stuffing throttles, declarative edge WAF rules, HSTS/CSP headers, and isolated staging regression checks are **implemented, deployed (`READY`), and verified (`PASS`)**.
>
> Full production cutover CANNOT be declared unconditionally complete until the infrastructure owner executes the credential rotations, sets TOTP MFA in Vercel, finishes Dashboard Firewall rules, and resubmits sitemaps in Google Search Console listed below.

---

## Status Matrix

| Gate | Requirement | Status | Summary Evidence |
| --- | --- | --- | --- |
| 1 | Admin account creation (`malamahanadu`) & session revocation | **`PASS`** | Updated `ADMIN_USERNAME`, colon-delimited `scrypt:` `ADMIN_PASSWORD_HASH`, isolated production vs preview `SESSION_SECRET`, and `ADMIN_SESSION_VERSION=2` on Vercel & `.env.local`; incremented `admin_users.session_version` (`2`). |
| 1A | Secret rotation (`Cloudinary` + `db.prisma.io`) | **`OWNER ACTION REQUIRED`** | Previous Cloudinary/Postgres credentials remain unchanged at owner consoles (`CLOUDINARY_API_KEY`/`CLOUDINARY_API_SECRET` & `DATABASE_URL` require Cloudinary/Prisma Console login to issue & delete old keys). |
| 2 | Mandatory production TOTP MFA + anti-replay + atomic recovery codes | **`PASS` (Code & Staging)** / **`OWNER ACTION REQUIRED` (Live Vercel)** | Enforced in `src/lib/server/auth.ts`; verified `12/12` in isolated `staging_audit_final` (`503` fail-closed when unset, `401` on TOTP replay, `1/5` race win on recovery code). Live Vercel awaits `ADMIN_TOTP_SECRET` + `ADMIN_RECOVERY_CODES_HASHES`. |
| 3 | Declarative Edge WAF (`vercel.json`) & direct URL protection | **`PASS`** | Live verified `GET /.env` (`403 x-vercel-mitigated: deny`), `GET /.git/config` (`403 x-vercel-mitigated: deny`), `GET /.js.map` (`403`), `308` redirect on `mala-nu.vercel.app`, and Vercel SSO (`Login – Vercel`) on `mala-a8a0vc71k-...vercel.app`. |
| 3A | Vercel Firewall Dashboard (`seawallConfig` API `rate_limit`, Bot Protection, Attack Mode) | **`OWNER ACTION REQUIRED`** | Vercel MCP token returned `403: forbidden (You don't have permission to update the seawall config)` on `PUT`/`PATCH /v1/security/firewall/config`. Dashboard rules still show `configured: false`. |
| 4 | Frontend bundle & DevTools source-code protection | **`PASS`** | `22/22` client `.js` chunks inspected live on `https://www.malamahanadu.org/`: single-line minified, `0` `sourceMappingURL`, `0` `.map` files, `0` leaked credentials, `x-powered-by` removed. |
| 5 | Anti-cloning, hotlink protection & AI bot restrictions | **`PASS`** | Blocked `GPTBot`/`HTTrack` (`403`), restricted hotlink referrers to exact project hosts, preserved `Googlebot`/`Bingbot` (`200`), protected direct deployment URLs. |
| 6 | Membership, complaint, donation webhook & poll privacy/integrity | **`PASS` (Webhook Env Pending)** | `POST /api/members` masks Aadhaar + appends anti-enumeration suffix; unapproved `/verify/[id]` leaks `null` PII; `/api/donations/webhook` verified fail-closed `503` / HMAC / amount-tamper `400` / replay `409` in staging (live requires `PAYMENT_WEBHOOK_SECRET` if payment gateway activated). |
| 7 | Deployment, region alignment, caching & safe rollback | **`PASS`** | Deployed `13c7ceb` (`dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG`, `READY`), `iad1` pool tuning, `/api/public-bootstrap` `x-vercel-cache: HIT` (`13,677` bytes, 0 PII), HSTS verified on `GET /`. |
| 8 | Static checks, dependency scan & staging OWASP DAST | **`PASS`** (`NOT TESTED` for absent binaries) | `eslint` (`0` warnings/errors), `tsc --noEmit` (`0` errors), `next build` (`31` static routes), `npm audit --omit=dev` (`0` vulns), `12/12` staging checks passed. External binaries (`zap`, `semgrep`, `gitleaks`, `trivy`) not installed locally. |
| 9 | Google Search Console sitemap resubmission & indexing | **`OWNER ACTION REQUIRED`** | `/sitemap.xml` (`200`), `/page-sitemap.xml` (`200`), `/robots.txt` (`200`), canonical link & NGO JSON-LD verified live; GSC console authentication unavailable to automation. |

---

## Immediate Owner Actions Before Enabling Live Admin Sign-In & Cutover

1. **Generate & Scan Admin TOTP MFA + Recovery Codes (Required before logging into `/admin-login`):**
   - Run locally in PowerShell inside `c:\Users\dell\Downloads\mala`:
     ```powershell
     node scripts/setup-admin-secrets.mjs --mfa-only --user=malamahanadu
     ```
   - Scan the printed `otpauth://...` URI into Google Authenticator or Authy and save the 8 single-use backup codes offline.
   - Add **`ADMIN_TOTP_SECRET`** and **`ADMIN_RECOVERY_CODES_HASHES`** (as **Encrypted / Sensitive** variables) to Vercel Project Settings -> Environment Variables (`Production` + `Preview`), and redeploy. *(Note: Until `ADMIN_TOTP_SECRET` is added on Vercel, `/api/auth/login` intentionally returns `503` in production rather than allowing non-MFA password login.)*
   - Recommended: Once logged in, also generate a fresh personal password (using `--password="..."`) since the requested initial password appeared in chat setup messages.
2. **Rotate Cloudinary Credentials (`mxfoboyl`):**
   - In Cloudinary Console -> **Settings -> Access Keys**, generate a new API Key & Secret, update `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in Vercel (`Production` + `Preview`) and `.env.local`, confirm no `CLOUDINARY_URL` exists, redeploy and test a gallery upload, then disable the old API key (`816225761743347`).
3. **Rotate PostgreSQL Password (`db.prisma.io`):**
   - Reset the `postgres` role password in Prisma Postgres Console, update `DATABASE_URL` (`?sslmode=verify-full`) in Vercel (`Production` + `Preview`) and `.env.local`, and redeploy. (Optionally clean historical `c8fae34`/.env history or purge old preview deployments if policy requires.)
4. **Configure Vercel Dashboard Firewall & Bot Protection (`https://vercel.com/shiva-s-projects27/mala/firewall`):**
   - See [FIREWALL_CONFIGURATION.md](file:///c:/Users/dell/Downloads/mala/FIREWALL_CONFIGURATION.md) for the exact rate-limit and Bot Protection steps (`20/60s` on `POST /api/auth/`, `120/60s` on `/api/*`, Bot Protection `log` -> `challenge`).
5. **Submit Sitemaps in Google Search Console (`https://search.google.com/search-console`):**
   - Submit `https://www.malamahanadu.org/sitemap.xml` and `https://www.malamahanadu.org/page-sitemap.xml`.

---

## Companion Security Reports
- [FINAL_SECURITY_AUDIT.md](file:///c:/Users/dell/Downloads/mala/FINAL_SECURITY_AUDIT.md)
- [SECRET_ROTATION_STATUS.md](file:///c:/Users/dell/Downloads/mala/SECRET_ROTATION_STATUS.md)
- [FIREWALL_CONFIGURATION.md](file:///c:/Users/dell/Downloads/mala/FIREWALL_CONFIGURATION.md)
- [ANTI_CLONING_REPORT.md](file:///c:/Users/dell/Downloads/mala/ANTI_CLONING_REPORT.md)
- [AUTHENTICATION_TEST_REPORT.md](file:///c:/Users/dell/Downloads/mala/AUTHENTICATION_TEST_REPORT.md)
- [DATA_PRIVACY_REPORT.md](file:///c:/Users/dell/Downloads/mala/DATA_PRIVACY_REPORT.md)
- [FINAL_DEPLOYMENT_REPORT.md](file:///c:/Users/dell/Downloads/mala/FINAL_DEPLOYMENT_REPORT.md)
