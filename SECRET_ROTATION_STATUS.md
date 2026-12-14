# Secret Rotation & Exposure Audit Report

**Project:** Mala Mahanadu Portal (`prj_ZEAbolUn0S7gvTixvvTyWVqYIzCX`)  
**Report Date:** `2026-12-14`  
**Security Rule:** Zero plaintext secrets, hashes, TOTP seeds, recovery codes, or credentials are recorded in this document.

---

## 1. Environment Variable & Credential Status Matrix

| Secret / Variable | Scope & Targets | Status | Evidence & Notes |
| --- | --- | --- | --- |
| `ADMIN_USERNAME` | Vercel (`production,preview,development`) & `.env.local` | **`PASS`** | Updated cleanly to `malamahanadu` (`encrypted` on Vercel, ID `N8pBbmOvtLAcroHt`, updated `2026-12-14`). |
| `ADMIN_PASSWORD_HASH` | Vercel (`production,preview,development`) & `.env.local` | **`PASS`** | Regenerated fresh 16-byte-salt `scrypt` digest using dotenv-safe `:` format (`scrypt:<salt>:<hex>`) for owner-requested admin password (`encrypted` ID `2x1JS693W0FnfrQC`). Note: Because the requested password was sent in chat setup, owner rotation to a private passphrase is recommended once MFA is active. |
| `SESSION_SECRET` (Production) | Vercel (`production` ONLY) | **`PASS`** | Rotated to a fresh 256-bit CSPRNG hex key isolated strictly to `production` (`encrypted` ID `rkNPtILmo4xNvhOf`). |
| `SESSION_SECRET` (Preview & Dev) | Vercel (`preview,development` ONLY) & `.env.local` | **`PASS`** | Created separate 256-bit CSPRNG keys (`b0dGM3G9vLD4m9sV` on Vercel Preview/Dev; independent key in `.env.local`) so preview session cookies cannot verify on production. |
| `ADMIN_SESSION_VERSION` | Vercel (`production,preview,development`) & `.env.local` | **`PASS`** | Incremented to `"2"` (`xeVjBahY4CNeuOQ6`); PostgreSQL `admin_users.session_version` for `adm_ae51f3eba1499cd8` also incremented to `2`, revoking all `v1` tokens. |
| `ADMIN_TOTP_SECRET` | Vercel (`production,preview`) & `.env.local` | **`OWNER ACTION REQUIRED`** | Not yet added in Vercel. Run `node scripts/setup-admin-secrets.mjs --mfa-only --user=malamahanadu` locally so only the owner sees the QR/Base32 secret, scan into Authenticator, add to Vercel, and redeploy. |
| `ADMIN_RECOVERY_CODES_HASHES` | Vercel (`production,preview`) & `.env.local` | **`OWNER ACTION REQUIRED`** | Generated alongside `ADMIN_TOTP_SECRET` by the `--mfa-only` command; store plaintext codes offline and paste SHA-256 digests into Vercel. |
| `CLOUDINARY_URL` conflict check | Vercel & `.env.local` | **`PASS`** | Verified neither Vercel Project Environment Variables nor `.env.local` define a conflicting `CLOUDINARY_URL` variable. |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Cloud `mxfoboyl` (Vercel `5UPoa631kWCkqY80`, `zexFTu0BzOfYF74t`) | **`OWNER ACTION REQUIRED`** | Pre-rotation credentials (`2026-12-13 11:42:00Z`) require owner login in Cloudinary Console to generate a replacement key/secret, redeploy on Vercel, verify gallery upload, and delete key ID `816225761743347`. |
| `DATABASE_URL` | `db.prisma.io:5432` (Vercel `YPWBQutmAomfEipb`) | **`OWNER ACTION REQUIRED`** | Pre-rotation credentials (`2026-12-13 11:31:00Z`) require owner login in Prisma Postgres Console to rotate the database password and update Vercel (`?sslmode=verify-full`) + `.env.local`. |
| `PAYMENT_WEBHOOK_SECRET` | Vercel (`production,preview`) | **`NOT TESTED` (Optional / Pending Gateway)** | Required only when an automated Razorpay/payment gateway webhook calls `/api/donations/webhook`; route safely fails closed (`503`) until set. |

---

## 2. Git History, Production JS Bundle & Runtime Activity Audit

### Git History Secret Scan (`--all` commits)
- `git log --all` scan for the exposed Cloudinary API secret token: **0 commits** (`PASS`).
- `git log --all` scan for the exposed PostgreSQL credential token and username (`db.prisma.io`): **0 commits** (`PASS`).
- `git log --all` scan for `CLOUDINARY_URL=`: **0 commits** (`PASS`).
- `git show c8fae34:.env.example` (boolean credential check): confirmed `DATABASE_URL` in commit `c8fae34` contained only placeholder `postgres://USER:PASSWORD@HOST:5432/postgres` (`hasRealCredential: false`).
- `git log --all -S "816225761743347" --oneline`: matched only documentation commit `0b78cb2` (`PRODUCTION_READINESS.md` noting the non-secret public API Key ID for console deactivation).
- `.next/static/` JS bundle scan (`final_security_suite` & Chromium live inspection of `22/22` chunks): **0 `.map` files**, **0 matches** for secrets (`PASS`).

### Database & Cloudinary Activity Review
- **PostgreSQL Production Activity (`pgStats` & `security_events` queried safely `2026-12-14`):**
  - `members: 2`, `donations: 1`, `complaints: 0`, `gallery: 22`, `security_events: 57`.
  - Event summary across `57` logged rows: `UNAUTHORIZED_ACCESS` (`39`, from automated endpoint audit probes), `CSRF_BLOCKED` (`7`), `AUTH_FAILURE` (`6`), `AUTH_SUCCESS` (`2`), `AUTH_LOCKOUT` (`1`), `RATE_LIMIT_EXCEEDED` (`1`), `AUTH_LOGOUT` (`1`). No anomalous bulk export or unexpected admin CMS overwrite events observed in the retained security event trail; remember owner-initiated password & key rotations eliminate exposure from earlier session chats.
- **Cloudinary Activity (`mxfoboyl`, queried via server Admin SDK `cloudinary.api.usage()`):**
  - Plan: `Free` | Total resources: `129` | Derived resources: `347` | Storage: `241,658,643` bytes | Bandwidth: `270,129,535` bytes | Requests: `3,318`.
  - No `error` returned; existing credentials still authenticate (`cloudinaryConfigured: true`) — **confirming owner rotation in Cloudinary Console is still pending** and should be completed + old key revoked immediately after testing replacement upload.

---

## 3. Exact Owner Rotation Order (Zero Downtime)

1. **Generate Admin MFA Secrets Locally:** Run `node scripts/setup-admin-secrets.mjs --mfa-only --user=malamahanadu`, scan the Authenticator QR, store the 8 recovery codes offline, and add `ADMIN_TOTP_SECRET` + `ADMIN_RECOVERY_CODES_HASHES` (`Encrypted`) to Vercel (`Production` & `Preview`) and `.env.local`.
2. **Rotate Cloudinary API Key:** In Cloudinary Console (`mxfoboyl` -> Settings -> Access Keys), create a **new** API Key & Secret, update `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` in Vercel + `.env.local`, redeploy, test uploading/deleting an image in `/admin/gallery`, and then **delete** the old key (`816225761743347`).
3. **Rotate PostgreSQL Password:** In Prisma Postgres Console, reset the `postgres` role password, update `DATABASE_URL` (`?sslmode=verify-full`) in Vercel (`Production` & `Preview`) + `.env.local`, and redeploy cleanly.
4. **Optionally Clean Legacy Previews:** Delete obsolete old Vercel deployments from Vercel Dashboard once verification of the rotated deployment succeeds, and use only post-rotation commits (`13c7ceb` or newer) as rollback targets.
