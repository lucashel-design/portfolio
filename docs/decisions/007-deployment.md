# 007 — Deployment

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The site uses Server Actions (contact form), a `proxy` (language detection), static pages
and server functions. It must go online, update itself on every push, keep secrets out of
the code, and be found by search engines in three languages.

## Needs

| #  | Need                                                         |
| -- | ------------------------------------------------------------ |
| N1 | Hosting that runs every Next.js feature used                 |
| N2 | Automatic deploys on push, preview links per branch          |
| N3 | Production secrets, never in the code                        |
| N4 | A public address                                             |
| N5 | A safety net: lint and build before shipping                 |
| N6 | SEO for a public site: sitemap and robots                    |
| N7 | Server functions close to the database                       |

## Options for N1

| Option | Pros | Cons |
| ------ | ---- | ---- |
| **Vercel (Hobby)** | Built by the Next.js team, zero config, free | Hobby is for personal, non-commercial use (a portfolio fits) |
| Netlify | Supports Next.js 16 with zero config | Equivalent, less direct |
| Cloudflare / AWS / Docker | Next.js 16.2 has a stable Adapter API | More setup and maintenance |
| GitHub Pages | Free | Static files only: no Server Actions, no proxy |

## Decisions

- **N1, N2 → Vercel Hobby**, connected to the GitHub repository: every push to `main`
  deploys production, every branch or pull request gets a preview URL.
- **N3 → environment variables in the Vercel dashboard**: `DATABASE_URL`, `RESEND_API_KEY`,
  `CONTACT_TO_EMAIL`, `IP_HASH_SALT` and `NEXT_PUBLIC_SITE_URL`. `.env.example` documents them.
- **N4 → the free `*.vercel.app` address for now.** A custom domain (≈ €10–20/year) is the
  next upgrade: a permanent address for the CV, and a custom sender for Resend. Changing it
  only means updating `NEXT_PUBLIC_SITE_URL`; no code changes.
- **N5 → GitHub Actions** (`.github/workflows/ci.yml`): `npm ci`, `npm run lint`,
  `npm run build` on every push and pull request. Next.js 16 no longer runs ESLint during
  `next build`, so without this a lint error could reach production.
- **N6 → `src/app/sitemap.ts` and `src/app/robots.ts`**, generated from the same data as the
  pages: every page in three languages with `hreflang` alternates (12 URLs today); the
  internal styleguide is disallowed. Both files have an extension, so the i18n `proxy` does not
  redirect them.
- **N7 → `vercel.json` with `"regions": ["fra1"]`**: functions run in Frankfurt, next to the
  Neon database, instead of the default US region.
- **Shared base URL:** `src/lib/site-url.ts` is used by the layout metadata, the sitemap and
  robots, so the address is defined in one place.

## Verification

Production build with `NEXT_PUBLIC_SITE_URL` set: `/robots.txt` lists the sitemap and the
disallow rule; `/sitemap.xml` contains 12 URLs, each with its three language alternates.

## Consequences

- ✅ Push-to-deploy with previews, CI on every change, secrets outside Git.
- ✅ Search engines get every page in every language.
- ⚠️ Vercel Hobby is non-commercial only; freelance work would need the Pro plan.
- ⚠️ The `vercel.app` address will change when a custom domain is added.
