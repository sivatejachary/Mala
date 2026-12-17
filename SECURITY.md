# Security Policy — Mala Mahanadu Portal

## Supported Versions

Security fixes are applied directly to the `main` branch of `https://github.com/sivatejachary/Mala` and deployed to `https://www.malamahanadu.org/`.

## Reporting a Vulnerability

Please **do not** disclose security vulnerabilities in public GitHub issues, pull requests, or public channels.

Report suspected vulnerabilities privately using GitHub's
[Report a vulnerability](https://github.com/sivatejachary/Mala/security/advisories/new)
advisory form. Include:

- A clear description of the vulnerability and potential impact
- Affected files, routes, API endpoints, or configuration
- Reproduction steps using an isolated local/staging environment (do not test destructively against production)
- Suggested remediation if available

We will acknowledge valid reports promptly and coordinate disclosure after a fix is verified in production.

## Scope

Security reports cover:

- Application code and API routes under `src/` on `main`
- Operational and deployment scripts under `scripts/`
- Authentication, CSRF, SSRF, XSS, SQL injection, rate limiting, and session security controls
- Production header and firewall configurations in `next.config.ts` and `vercel.json`
