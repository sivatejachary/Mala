# Mala Mahanadu (`malamahanadu`)

Official bilingual civic portal for **Mala Mahanadu (మాల మహానాడు)** across **Telangana & Andhra Pradesh** (`https://www.malamahanadu.org/`), built with Next.js 16 (App Router, React 19, TypeScript strict), Tailwind CSS v4, PostgreSQL, and Cloudinary.

## Features

- **Bilingual UI (Telugu / English):** Defaults to Telugu with live switching to English across banners, navigation, district/mandal directories, notices, forms, SEO metadata, and titles.
- **Public Civic Portal Pages:**
  - Home portal with hero sliders, notices ticker, government schemes, regional initiatives, community poll, sidebar social showcase, and membership spotlight (`/`)
  - About & Ideology (`/about`), Knowledge Centre (`/knowledge-centre`), Leadership & District Presidents (`/key-persons`, `/district-persons`), Gallery (`/gallery`), and Official Social Media Feeds (`/social-media`)
  - Online Membership Registration & QR Digital ID verification (`/membership`, `/verify`, `/verify/[memberId]`)
  - Grievance Redressal (`/complaints`), Application Tracker (`/track`), and Donations (`/donations`)
- **Official Social Media Synchronization (`/social-media` & `/admin/social-media`):**
  - Connects Instagram (`@malamahanadu_org`), Facebook (`@malamahanadu.org`), YouTube (`@Malamahanadu-l5d`), and X (`@malamahanadu5`) with PostgreSQL persistence, 15-minute cron/auto sync (`/api/social-sync/cron`), and manual URL embed curation.
- **PostgreSQL & Cloudinary Backend:**
  - Parameterized `pg` connection pool (`src/lib/server/db.ts`) with idempotent schema initialization and advisory lock protection.
  - Server-side Cloudinary image optimization and upload handling (`src/lib/server/cloudinary.ts`).
  - Hardened admin authentication using scrypt password verification, optional TOTP 2FA + single-use recovery codes, HMAC-SHA256 `HttpOnly` sessions (`mm_admin_session`), CSRF Origin verification, DB rate limiting, and security audit logging.
- **Admin Dashboard (`/admin-login` -> `/admin/*`):**
  - Protected dashboards for `/admin/dashboard`, `/admin/members`, `/admin/complaints`, `/admin/donations`, `/admin/gallery`, `/admin/content`, and `/admin/social-media`.

## Backend API Endpoints

- `GET /api/health` — Database connectivity and runtime check
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session` — Admin session & 2FA authentication
- `GET /api/bootstrap`, `GET /api/public-bootstrap`, `GET /api/stats`, `POST /api/stats/visit` — Portal state and visitor telemetry
- `GET /api/members` *(admin)*, `POST /api/members` *(public)*, `PATCH|DELETE /api/members/[id]` *(admin)*, `GET /api/members/verify/[memberId]`
- `GET /api/donations` *(admin)*, `POST /api/donations` *(public)*, `PATCH|DELETE /api/donations/[id]` *(admin)*, `POST /api/donations/webhook`
- `GET /api/complaints` *(admin)*, `POST /api/complaints` *(public)*, `PATCH|DELETE /api/complaints/[id]` *(admin)*, `GET /api/track`
- `GET /api/gallery` *(public)*, `POST /api/gallery` *(admin)*, `DELETE /api/gallery/[id]` *(admin)*
- `GET /api/content` *(public)*, `POST /api/content` *(admin)*, `GET|POST /api/poll`
- `GET /api/social-media`, `GET /api/social-feeds`, `GET|POST /api/social-sync/cron`, `GET|POST /api/admin/social-media`, `PATCH|DELETE /api/admin/social-media/[id]`
- `POST /api/upload`, `GET /api/uploads/[filename]`, `GET /api/admin/security` *(admin)*

## Project Structure

```text
src/
  app/                            # Next.js App Router pages, sitemaps & API routes
  components/sites/malamahanadu/  # Mala Mahanadu portal UI, ID cards, modals & admin shell
  components/ui/                  # Reusable UI primitives
  lib/                            # Bilingual data, i18n, SEO, Cloudinary & server modules (`src/lib/server/`)
  types/malamahanadu.ts           # TypeScript domain models
public/                           # Logos, icons, site imagery & static assets
scripts/                          # Admin secret setup, PostgreSQL backup & Cloudinary asset scripts
```

## Prerequisites & Commands

- Node.js `24+` and PostgreSQL (`DATABASE_URL`)

```bash
npm install
npm run check   # ESLint + TypeScript + Next.js production build
npm run dev     # Local development server
npm run start   # Local production server
```

See [`.env.example`](.env.example) for required environment variables (`DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `ADMIN_TOTP_SECRET`, `CLOUDINARY_*`, `CRON_SECRET`, and optional social API keys).
