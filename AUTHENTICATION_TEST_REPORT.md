# Authentication & Session Security Test Report

**Audit Date:** `2026-12-14`  
**Isolated Test Harness:** Production `next start` (`127.0.0.1:3097` & `127.0.0.1:3098`) connected to dedicated PostgreSQL schema `staging_audit_final` (dropped cleanly after tests).

---

## 1. Account Provisioning & Credential State

| Control | Value / Configuration | Status | Notes |
| --- | --- | --- | --- |
| Admin Username | `malamahanadu` | **`PASS`** | Updated on Vercel (`production,preview,development`), `.env.local`, and `public.admin_users`. |
| Password Storage | `scrypt:<16B salt hex>:<64B derived hex>` (`N=16384, r=8, p=1`) | **`PASS`** | Fixed `dotenv-expand` `$` truncation by supporting & emitting `:`-delimited hashes (`loadEnvConfig` length verified `168`). Plaintext `ADMIN_PASSWORD` fallback disabled in production. |
| Session Signing Secret (`SESSION_SECRET`) | Distinct 256-bit CSPRNG hex keys per environment | **`PASS`** | Isolated `production` key vs `preview,development` key on Vercel; fail-closed if `< 32` chars in production. |
| Session Version Revocation | `ADMIN_SESSION_VERSION=2` & DB `session_version=2` | **`PASS`** | Incremented to revoke all prior tokens; checked in both `verifySessionToken()` and edge `src/proxy.ts`. |
| Live TOTP Enrollment (`ADMIN_TOTP_SECRET` + `ADMIN_RECOVERY_CODES_HASHES`) | Generated cleanly via `scripts/setup-admin-secrets.mjs --with-mfa` / `--mfa-only` | **`OWNER ACTION REQUIRED`** (Live Vercel) | Verified in staging; not yet added to live Vercel so owner privately scans Authenticator QR without exposing secrets in chat. |

---

## 2. Executed Authentication Security Tests (`staging_audit_final`)

| Test Case | Expected Behavior | Observed Result | Status |
| --- | --- | --- | --- |
| Mandatory production config enforcement (`ADMIN_TOTP_SECRET` omitted on port `3097` with `NODE_ENV=production`) | Authentication fails securely (`503`) without falling back to password-only login | HTTP **`503`** (`AUTH_UNCONFIGURED` logged) | **`PASS`** |
| Incorrect password (`WrongPassword#99`) | Rejected securely with generic error | HTTP **`401`** | **`PASS`** |
| Valid username + password, empty OTP | Triggers MFA challenge (`mfaRequired: true`) | HTTP **`401`**, `mfaRequired: true` (`AUTH_MFA_REQUIRED`) | **`PASS`** |
| Expired TOTP (`-5` 30-second steps = `-150s`) | Rejected with failure count increment | HTTP **`401`** | **`PASS`** |
| Valid 6-digit RFC-6238 TOTP (`stepDelta = 0`) | Signs in and sets `HttpOnly`, `SameSite=Strict` `mm_admin_session` cookie | HTTP **`200`**, cookie verified (`HttpOnly`, `SameSite=Strict`) | **`PASS`** |
| **TOTP Replay Attack** (immediate reuse of exact same 6-digit TOTP within the 30s window) | Blocked atomically by PG advisory lock (`pg_advisory_xact_lock(23772003)`) + `used_totp_codes` step/digest tracker | HTTP **`401`** (`AUTH_FAILURE`) | **`PASS`** |
| **Concurrent Recovery Code Race Attack** (`Promise.all` of 5 parallel `POST /api/auth/login` using identical recovery code) | PostgreSQL advisory lock (`23772002`) allows strictly 1 consumer | `1 x HTTP 200`, `4 x HTTP 401` | **`PASS`** |
| Sequential replay of burned recovery code | Permanently rejected | HTTP **`401`** | **`PASS`** |
| OTP Brute-Force Protection (5 bad OTP attempts after valid password) | Triggers persistent PostgreSQL lockout with `Retry-After` header | HTTP **`429`** + `Retry-After` after 4 wrong OTPs | **`PASS`** |
| Unauthenticated `/api/members`, `/api/donations`, `/api/complaints`, `/api/admin/security` | Rejected with `401` and `no-store` | All returned HTTP **`401`** (verified `GET /api/members` -> `401` live too) | **`PASS`** |
| Unauthenticated `GET /admin/dashboard` page access | Server-side edge proxy redirect before SSR render | HTTP **`307`** -> `/admin-login` | **`PASS`** |
| Logout Session Revocation (`POST /api/auth/logout` -> reuse cookie on `GET /api/members`) | JTI stored in `revoked_tokens`; subsequent requests fail immediately | Logout `200`; reused cookie -> **`401`** | **`PASS`** |
| Audit log hygiene (`GET /api/admin/security`) | Audit events recorded with zero secrets, passwords, hashes, TOTP seeds, or recovery codes | `34` staging events logged; `0` secret string leaks | **`PASS`** |
