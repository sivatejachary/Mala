# Contributing to Mala Mahanadu Portal

Thank you for helping improve the **Mala Mahanadu (`sivatejachary/Mala`)** civic portal.

## Ways to Contribute

- **Portal UI & Bilingual Content** — Improve Telugu/English accessibility, responsiveness, and page components under `src/components/sites/malamahanadu/`.
- **Backend APIs & Sync** — Enhance PostgreSQL queries, validation, social media sync connectors, or admin controls under `src/lib/server/` and `src/app/api/`.
- **Security & Testing** — Strengthen input validation, rate limiting, and Playwright verification suites.
- **Documentation** — Keep `README.md`, `AGENTS.md`, `.env.example`, and technical reports up to date.

Browse [open issues](https://github.com/sivatejachary/Mala/issues) for existing tasks or open a new issue before starting large architectural changes.

## Development Setup

**Prerequisites:** [Node.js](https://nodejs.org/) `24+` and a staging PostgreSQL database.

```bash
git clone https://github.com/sivatejachary/Mala.git
cd Mala
npm ci
```

Copy `.env.example` to `.env.local` and configure test credentials (`node scripts/setup-admin-secrets.mjs`). Never insert dummy records into the production database or commit `.env.local`.

Before opening a pull request, confirm all checks pass:

```bash
npm run check   # lint + typecheck + build
```

## Submitting a Pull Request

1. Create a focused branch from `main` (for example, `fix/social-sync` or `feat/district-directory`).
2. Keep changes scoped and avoid exposing secrets or local asset dumps (`images/`).
3. Run `npm run check` (`eslint`, `tsc --noEmit`, `next build`) and ensure zero errors.
4. Open a pull request against `main`, fill out the PR checklist, and reference related issues.
