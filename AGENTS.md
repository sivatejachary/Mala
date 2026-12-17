<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Mala Mahanadu Portal (`malamahanadu`)

## What This Is
Official bilingual civic portal for **Mala Mahanadu (మాల మహానాడు)** across Telangana & Andhra Pradesh (`https://www.malamahanadu.org/`), hosted on GitHub (`sivatejachary/Mala`) and deployed on Vercel.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **Database:** PostgreSQL (`pg` connection pool, parameterized SQL)
- **Media:** Cloudinary (`cloudinary` server SDK + optimized delivery)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React & custom Mala Mahanadu / Social SVG icons
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utilities or scoped CSS; avoid inline styles unless behavior needs dynamic values
- 2-space indentation
- Responsive: mobile-first (zero horizontal overflow across mobile, tablet, desktop)

## Engineering & Security Principles
- **Zero dummy production content** — display authentic content or honest empty states; test write flows only against isolated staging schemas
- **Real bilingual content** — Telugu primary UI with complete English parity
- **Server-side secrets & validation** — keep DB credentials, auth secrets, Cloudinary secrets, and social tokens exclusively inside server modules (`src/lib/server/`) and `.env.local` / Vercel env vars

## Project Structure
```
src/
  app/                        # Next.js routes & API handlers
  components/                 # React components
    ui/                       # shadcn/ui primitives
    sites/malamahanadu/       # Mala Mahanadu portal components & admin views
  lib/                        # Data modules, i18n, SEO, Cloudinary & server DB/sync
  types/                      # TypeScript interfaces
  hooks/                      # Custom React hooks
public/                       # Portal logos, banners, icons, SEO & site assets
scripts/                      # Admin secrets, backup & Cloudinary upload scripts
```
