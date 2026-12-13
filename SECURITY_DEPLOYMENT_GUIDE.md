# Security Deployment & Operations Guide

> [!CAUTION]
> Never commit `.env.local` or print production passwords, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, or `ADMIN_TOTP_SECRET` in source files, issues, or reports.

---

## 1. Mandatory Immediate Actions Before / After Production Deploy

### A. Generate & Rotate Admin Secrets Immediately
Because a static default credential previously existed in git history (`README.md` / `src/lib/server/auth.ts`), **rotate the admin password immediately**:

```bash
# Generates a fresh scrypt hash, 256-bit SESSION_SECRET, and optional 2FA Base32 TOTP secret:
node scripts/setup-admin-secrets.mjs --with-mfa
```

Set these Environment Variables in **Vercel Project Settings -> Environment Variables** (`Production` and `Preview`):

| Variable | Value / Format | Required? |
| --- | --- | --- |
| `ADMIN_USERNAME` | Administrator login ID (avoid predictable names if desired) | Yes (defaults to `admin`) |
| `ADMIN_PASSWORD_HASH` | Output `scrypt$<salt>$<hex>` from `setup-admin-secrets.mjs` | **Yes** (login returns `503` without `ADMIN_PASSWORD_HASH` or `ADMIN_PASSWORD`) |
| `SESSION_SECRET` | Random `>= 32` byte hex string from `setup-admin-secrets.mjs` | **Yes** (required so `src/proxy.ts` cryptographically verifies `/admin/*` at edge) |
| `ADMIN_TOTP_SECRET` | Base32 secret from `--with-mfa`; scan the `otpauth://` URI in Google Authenticator / Authy | **Strongly Recommended** |
| `ADMIN_SESSION_VERSION` | `1` (increment to `2`, `3`... anytime to revoke all active admin cookies immediately) | Optional (`1` default) |
| `NEXT_PUBLIC_SITE_URL` | `https://www.malamahanadu.org` | Yes |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Your Google Search Console verification token (if using meta tag verification) | Optional |

### B. Verify Production Login Fail-Closed & MFA
1. After adding variables in Vercel, trigger a clean redeploy (`vercel --prod` or push commit).
2. Confirm navigating to `https://www.malamahanadu.org/admin/dashboard` unauthenticated redirects `307` to `/admin-login`.
3. Sign in via `/admin-login` using the rotated password (and 6-digit Authenticator code if `ADMIN_TOTP_SECRET` is set).
4. Inspect `GET /api/admin/security` while signed in (or server logs) to verify `passwordHashConfigured: true`, `sessionSecretConfigured: true`, `mfaConfigured: true`, and `sqliteIntegrityOk: true`.

---

## 2. Database Security, Backups, & Vercel Persistence Notice

- **Current Architecture:** The application uses Node's built-in `node:sqlite` (`DatabaseSync`). On local/VPS hosts, data writes to `MALAMAHANADU_DB_PATH` (`data/malamahanadu.sqlite`) with `0o700` directory and `0o600` file permissions.
- **Important Serverless Limitation:** On Vercel Serverless Functions, local disk outside `/tmp` is read-only and `/tmp/malamahanadu.sqlite` is ephemeral per warm container rather than encrypted cross-region persistent storage.
- **Recommended Production Upgrade Path (for permanent PII persistence & encryption at rest):**
  1. Provision a managed database (e.g., Vercel Postgres / Neon Postgres or Turso libSQL with TLS + encryption at rest and least-privilege DB roles) and move `repositories.ts` queries to parameterized SQL on that managed database.
  2. Move admin media uploads (`/api/upload`) to **Vercel Blob** or **S3/R2** with private/signed access controls for sensitive identity records.
- **Local / VPS Backup & Recovery Schedule:**
  Run `node scripts/backup-sqlite.mjs` on a scheduled cron (writes verified `VACUUM INTO` snapshots under `data/backups/` with `PRAGMA integrity_check`). To restore after corruption or accidental loss, stop the server, verify integrity of the snapshot, replace the primary `.sqlite` file cleanly, and restart Node.

---

## 3. Infrastructure Security (Vercel / Optional Cloudflare WAF)

- **Vercel Deployment Protection & Firewall:** In Vercel -> Security -> Firewall, enable Managed Rules / Attack Challenge Mode if you experience automated form spam or DDoS spikes.
- **Cloudflare WAF + Adaptive Turnstile (Optional DNS Front):** Currently DNS points directly to Vercel DNS (`www` CNAME + `@` A record). If you later place Cloudflare proxy (orange cloud) in front:
  1. Keep SSL/TLS mode on **Full (Strict)**.
  2. Enable Bot Fight Mode and WAF Managed Rules.
  3. Add adaptive Turnstile challenges on high-value public submission forms (`/membership`, `/complaints`, `/donations`) while exempting `Googlebot` / `Bingbot`.

---

## 4. Google Search Console Sitemaps Fix

The Google Search Console screenshot (`Dec 5 & Dec 8, 2026`, prior to the Dec 12 Vercel DNS cutover) showed errors on:
1. `https://malamahanadu.org/sitemap.xml` (caused by pre-migration WordPress host/TLS failure; now redirects `308` cleanly to `https://www.malamahanadu.org/sitemap.xml` and returns `200 application/xml`).
2. `https://malamahanadu.org/page-sitemap.xml` (legacy WordPress sitemap URL previously returning `404`; now served cleanly at `/page-sitemap.xml` with HTTP `200 application/xml`).

**After deploying this update:**
1. Open Google Search Console -> **Sitemaps**.
2. Submit **`https://www.malamahanadu.org/sitemap.xml`** (or `https://www.malamahanadu.org/page-sitemap.xml`).
3. Both `/sitemap.xml` and `/page-sitemap.xml` now respond HTTP `200` and allow `Googlebot` in `robots.txt` while blocking unauthorized AI dataset scrapers (`GPTBot`, `CCBot`, `Google-Extended`, `ClaudeBot`, etc.).
