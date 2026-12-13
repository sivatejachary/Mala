# Mala

Mala Mahanadu (మాల మహానాడు) bilingual civic portal (Telugu default with dynamic English toggle) powered by Next.js 16 (App Router, React 19, TypeScript) and a Node.js backend using native `node:sqlite` and `node:crypto`.

## Features

- **Bilingual UI (Telugu / English):** Defaults to Telugu with live switching to English across banners, navigation, forms, and document titles.
- **Public Portal Pages:** Home slider & community poll, About, Key Persons, District Persons (33 Telangana districts), Media Gallery, Online Membership & QR Digital ID verification (`/verify/[memberId]`), Grievance Redressal (`/complaints`), and Donations (`/donations`).
- **Node.js Backend (`node:sqlite` + `node:crypto`):**
  - Persistent SQLite database (`data/malamahanadu.sqlite`) with idempotent seeding inside transactions (`src/lib/server/db.ts`).
  - Stateless HMAC-SHA256 `HttpOnly` cookie sessions (`mm_admin_session`) and cookie-tracked poll voting (`mm_poll_voted`) in `src/lib/server/auth.ts`.
- **Admin Dashboard (`/admin-login` → `/admin/*`):** Protected review workflows for Members, Donations, Complaints, and Gallery items.

## Backend API Endpoints

- `GET /api/health` — Database connectivity, Node runtime info, and entity counts
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session` — Admin session authentication
- `GET /api/members` *(admin)*, `POST /api/members` *(public)*
- `PATCH /api/members/[id]` *(admin)*, `DELETE /api/members/[id]` *(admin)*
- `GET /api/members/verify/[memberId]` — Public Digital ID verification lookup (masked Aadhaar)
- `GET /api/donations` *(admin)*, `POST /api/donations` *(public)*, `PATCH|DELETE /api/donations/[id]` *(admin)*
- `GET /api/complaints` *(admin)*, `POST /api/complaints` *(public)*, `PATCH|DELETE /api/complaints/[id]` *(admin)*
- `GET /api/gallery` *(public)*, `POST /api/gallery` *(admin)*, `DELETE /api/gallery/[id]` *(admin)*
- `GET /api/poll` *(public)*, `POST /api/poll` *(public, cookie-limited)*
- `GET /api/stats`, `POST /api/stats/visit` — Visitor counter and portal totals

## Prerequisites

- Node.js `24+` (built and verified on Node.js with native `node:sqlite`)

## Running Locally

```bash
npm install
npm run build
npm run start
```

For development mode:

```bash
npm run dev
```

Verification commands:

```bash
npm run typecheck
npx eslint src
npm run build
```

## Environment Variables (Required in Production)

Generate strong credentials locally or for Vercel deployment with `node scripts/setup-admin-secrets.mjs`:

| Variable | Purpose | Default |
| --- | --- | --- |
| `ADMIN_USERNAME` | Admin login username | `admin` |
| `ADMIN_PASSWORD_HASH` | Scrypt password hash (`scrypt$<salt>$<hash>`) | Required (no default password) |
| `SESSION_SECRET` | HMAC-SHA256 cookie & proxy signing key (`>= 32` chars) | Generated CSPRNG runtime key if omitted |
| `ADMIN_TOTP_SECRET` | Optional RFC 6238 Base32 TOTP secret for admin 2FA | Disabled unless set |
| `ADMIN_SESSION_VERSION` | Bump to immediately invalidate all active sessions | `1` |
| `MALAMAHANADU_DB_PATH` | SQLite database file path | `data/malamahanadu.sqlite` |
