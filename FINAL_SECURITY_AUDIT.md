# Final Security Audit Report — Mala Mahanadu Portal

**Target Production Origin:** `https://www.malamahanadu.org/`  
**Latest Verified Production Commit & Deployment:** `13c7ceb` (`dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG`, state `READY`)  
**Previous Security Hardening Commit:** `551460b` (`dpl_H1fuoE8rLtw6J3wzgqEFzduLEGqe`)  
**Audit Date:** `2026-12-14`

---

## Executive Summary

A full-stack source, infrastructure, runtime API, DevTools bundle, and isolated PostgreSQL staging audit was executed against the Mala Mahanadu portal. **Nine concrete security gaps** were identified during inspection and testing, **all code and edge-routing gaps were fixed and re-tested cleanly (`12/12` staging checks `PASS` + live Chromium verification `PASS`)**, and **four owner-authenticated console actions** are clearly separated as `OWNER ACTION REQUIRED`.

---

## Finding Ledger (Before -> Fix -> Re-Test Evidence)

| ID | Finding & Severity | Affected Files / Endpoint | Root Cause | Implemented Fix | Verification Status |
| --- | --- | --- | --- | --- | --- |
| **AUD-01** | **High** — Production login did not require `ADMIN_TOTP_SECRET` if unset; TOTP allowed 90s replay | `src/lib/server/auth.ts`, `src/app/api/auth/login/route.ts` | `verifyMfaStep()` returned `{ configured: true, valid: true }` when `ADMIN_TOTP_SECRET` was empty; `verifyTotpCode()` was stateless across `[-1, 0, +1]` steps. | Made valid `ADMIN_PASSWORD_HASH`, 32+ char `SESSION_SECRET`, and valid Base32 `ADMIN_TOTP_SECRET` mandatory when `NODE_ENV === "production"` (`503` fail-closed); added PostgreSQL advisory-locked `verifyAndConsumeTotpCode()`. | **`PASS`** (`503` when unset, `401` on OTP replay) |
| **AUD-02** | **High** — Wrong OTP did not trigger brute-force lockout counter | `src/app/api/auth/login/route.ts` | `if (result.mfaRequired)` returned `401` before calling `recordFailedLoginAttempt()`. | Recorded `recordFailedLoginAttempt()` + high/critical `AUTH_FAILURE` audit event whenever a non-empty invalid/replayed OTP/recovery code is submitted. | **`PASS`** (`429` + `Retry-After` after 4 failed OTPs) |
| **AUD-03** | **Medium** — `.env` parser `$` expansion truncated `scrypt$salt$hex` hashes in `.env.local` | `src/lib/server/auth.ts`, `scripts/setup-admin-secrets.mjs`, `.env.local`, Vercel env | `@next/env` (`dotenv-expand`) expanded `$salt` and `$hex` in unquoted env files, reducing hash length to `6` (`"scrypt"`). | Added dual delimiter support (`$ ` and `:`) in `SCRYPT_HASH_RE` and emitted colon-delimited `scrypt:<salt>:<hex>` hashes cleanly. | **`PASS`** (`loadEnvConfig` length `168`; login verified) |
| **AUD-04** | **Medium** — Edge middleware did not enforce `ver` on env sessions or reject rotated sessions at route boundary | `src/proxy.ts`, `src/lib/server/auth.ts` | `verifyProxyAdminCookie()` validated HMAC signature and `exp`, ignoring `decoded.ver`; `SESSION_SECRET` was shared across production & preview. | Included `kind: "env" | "db"` in session tokens; `src/proxy.ts` enforces exact `ADMIN_SESSION_VERSION`+hash fingerprint for env sessions and 32+ char `SESSION_SECRET`; split Vercel `SESSION_SECRET` across `production` vs `preview,development`. | **`PASS`** |
| **AUD-05** | **High** — Unapproved member verification returned PII; new member IDs were sequential (`-0001`); registration echoed Aadhaar | `src/app/api/members/route.ts`, `src/app/api/members/verify/[memberId]/route.ts`, `src/lib/server/repositories.ts`, `src/app/verify/[memberId]/page.tsx` | `toPublicVerifiedMember()` returned masked Aadhaar and was returned even when `status !== "approved"`; `createMember()` issued sequential IDs without random entropy. | Appended cryptographic 4-char Crockford Base32 suffix (`MM-TS-STATE-XXXX-YYYY`) on new registrations; masked Aadhaar in `POST /api/members` response; stripped Aadhaar (`""`) on approved verify; returned `member: null` for all non-approved IDs; throttled lookups to `12/min`. | **`PASS`** |
| **AUD-06** | **High** — Poll voting relied on unsigned cookie without IP+UA fingerprint throttling | `src/app/api/poll/route.ts`, `src/app/api/bootstrap/route.ts`, `src/lib/server/auth.ts` | Cookie-cleared scripts could bypass duplicate checks at up to `15/min`. | Signed `mm_poll_voted` with HMAC-SHA256; added `user-agent` presence validation and persistent PostgreSQL `poll-cast-v{version}` rate limit (`2` votes per 24h per IP+UA hash). | **`PASS`** (`signedCookie=yes`, repeated burst blocked `429`) |
| **AUD-07** | **High** — Complaint attachments only checked base64 MIME prefix; donation webhook handler did not exist yet | `src/lib/server/validators.ts`, `src/app/api/donations/webhook/route.ts` | Forged `data:application/pdf;base64,...` containing `<script>` passed regex check; no signed webhook endpoint existed. | Decoded complaint attachment bytes and validated `%PDF-`, JPEG, PNG, GIF, WEBP, and clean UTF-8 signatures; enforced strict integer INR donation amounts; created `/api/donations/webhook` with fail-closed `503`, HMAC-SHA256 `timingSafeEqual`, timestamp tolerance, PG replay lock, and amount matching. | **`PASS`** (`spoofPdf=400`, `fracDon=400`, `badSig=401`, `tamperAmt=400`, `replay=409`) |
| **AUD-08** | **Medium** — Unauthenticated `/api/health` ran 5 DB count queries; `*.vercel.app` hotlink filter was overly broad; `GET /` CDN cache missed HSTS | `src/app/api/health/route.ts`, `src/proxy.ts`, `src/app/api/uploads/[filename]/route.ts`, `next.config.ts`, `vercel.json` | `/api/health` executed `getDatabaseHealthStats()` before `getSessionFromRequest()`; `NON_CSP_SECURITY_HEADERS` omitted HSTS when CDN served build-time prerender cache; `mala-nu.vercel.app` served site directly. | Moved `getSessionFromRequest()` first in `/api/health`; tightened `.vercel.app` referer allowlist to this project's Vercel domains; added Vercel-scoped HSTS header in `next.config.ts` and `308` canonical redirect + `mitigate: deny` rules in `vercel.json`. | **`PASS`** (Verified live on `dpl_4StSBKrbP2vWvc7qbGbxo3b2vhqG`) |
| **AUD-09** | **Critical** — Live Vercel missing `ADMIN_TOTP_SECRET` / `ADMIN_RECOVERY_CODES_HASHES`; Cloudinary & DB rotation + Vercel Firewall API `403` + GSC console auth | Live Infrastructure / Consoles | Owner-only console permissions required for key generation, `seawallConfig` writes (`403` from MCP OAuth), and Google Search Console. | Added `--mfa-only --user=malamahanadu` mode in `scripts/setup-admin-secrets.mjs`; documented exact console actions cleanly. | **`OWNER ACTION REQUIRED`** |

---

## Automated Tooling & External Scanner Coverage

| Check / Tool | Outcome | Details |
| --- | --- | --- |
| `npm run check` (`eslint`, `tsc --noEmit`, `next build`) | **`PASS`** | `0` ESLint warnings/errors, `0` TypeScript errors, `31` static + dynamic routes built cleanly. |
| `npm audit --omit=dev` | **`PASS`** | `0` production dependency vulnerabilities. |
| Isolated Staging Security Suite (`staging_audit_final`) | **`PASS`** | `12 / 12` integration, MFA replay, race-condition (`5x Promise.all`), CSRF, SSRF, SQLi, XSS, magic-byte, webhook, and bundle tests passed against real `next start` + isolated PostgreSQL schema (dropped cleanly afterward). |
| Live Chromium & Header Verification (`https://www.malamahanadu.org/`) | **`PASS`** | Inspected live DOM, `22/22` JS chunks, `.map` probe (`403`), edge WAF (`403 x-vercel-mitigated: deny`), HSTS on `GET /`, `mala-nu.vercel.app` `308` redirect, and direct deployment SSO (`Login – Vercel`). |
| `OWASP ZAP` / `semgrep` / `gitleaks` / `trivy` binaries | **`NOT TESTED`** | None of these external binaries are installed on the local Windows workstation (`Get-Command` returned `False`); equivalent DAST, SAST, bundle, and git history scans were executed via Playwright/Chromium, Node test harnesses, `eslint`, `tsc`, `npm audit`, and `git log`. |
