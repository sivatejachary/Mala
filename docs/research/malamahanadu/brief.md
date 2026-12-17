# Mala Mahanadu Portal — Architecture & Functional Brief

## Brand Identity & Visual System
- **Organisation:** **Mala Mahanadu (మాల మహానాడు)** — Telangana & Andhra Pradesh (`https://www.malamahanadu.org/`)
- **Palette Tokens:** Primary Royal Blue (`#0747a6`), Ambedkarite Deep Navy (`#1a1f37`), Gold Accent (`#ffcb05`), Civic Green (`#018141`), Crimson Callout (`#ed1c24` / `#d71920`), Cream Surface (`#fffdf6`), and Sand Highlight (`#d7d0b6`).
- **Typography:** `Hind Guntur`, `Noto Sans Telugu`, `Mallanna`, and `Roboto` with Telugu default and live English language toggle.

## Media & Data Architecture
- **Media Storage:** Curated campaign banners, leader portraits, gallery media, and QR posters hosted via Cloudinary (`src/lib/cloudinary-url.ts` / `src/lib/server/cloudinary.ts`) and `/public/sites/malamahanadu/`.
- **Database:** Parameterized PostgreSQL schema (`src/lib/server/db.ts`) storing members, complaints, donations, poll options, CMS overrides, gallery items, uploaded documents, security audit logs, rate limits, and social media sync tables (`social_accounts`, `social_posts`, `social_sync_logs`).

## Portal Routes
- `/` — Integrated Mala Mahanadu Homepage (multi-tier branding header & sticky nav, breaking ticker, circular 3D hero banner carousel, Dec 27 Maha Dharna spotlight, 3-column news/circular-leadership grid, APPSC-style government welfare & notifications board, digital movement charter, regional initiatives grid, Vision/Mission + interactive Poll + broadcast spotlight, Dr. B.R. Ambedkar & P.V. Rao tribute, 4-column community pillars, gallery carousel, social channels widget + quick membership registration, About Mala Mahanadu, multi-column footer, dismissible notification toast, scroll-to-top).
- `/about` — Organisation Ideology, Vision & Mission, 3 Core Pillars, and Historical Background accordions.
- `/key-persons` — National & State Leadership profiles with interactive detail modals.
- `/district-persons` — Filterable Telangana & Andhra Pradesh District Presidents directory with direct phone/email actions.
- `/knowledge-centre` — Constitutional rights, legal awareness, scholarships & community FAQs.
- `/social-media` — Dedicated bilingual social media hub syncing official Instagram (`@malamahanadu_org`), Facebook (`@malamahanadu.org`), YouTube (`@Malamahanadu-l5d`), and X (`@malamahanadu5`).
- `/gallery` — Photo & video showcase with lightbox viewer.
- `/membership` — Aadhaar-validated digital membership portal (Telangana & AP state/district/mandal cascading dropdowns, webcam/photo upload, live Front & Back ID card with QR verification & print-PDF, official `6303977720` helpline & member mobile display, membership rules).
- `/verify` & `/verify/[memberId]` — Public QR/ID verification portal.
- `/complaints` & `/track` — Citizen grievance submission and application status tracker.
- `/donations` — Payment & acknowledgement portal with administrative verification.
- `/admin-login` & `/admin/{dashboard,members,donations,complaints,gallery,content,social-media}` — 2FA TOTP protected Admin Portal.
- `/privacy-policy`, `/terms-of-service`, `/sitemap`, `/sitemap.xml`, `/page-sitemap.xml` — Legal & SEO pages.
