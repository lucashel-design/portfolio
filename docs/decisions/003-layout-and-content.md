# 003 — Layout, sections and content

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

With i18n (ADR 001) and the design system (ADR 002) in place, the site needs its real
structure and content. The layout was first designed in Figma (file "Portfolio — Lucas
Helfensteller": design-system page and three screens) and reviewed there. Review comments
that shaped this step:

- The hero label says only "Junior Frontend Developer" (no city).
- The hero must not list technologies, which can sound limiting; use adjectives instead.
- The marquee band was not needed as designed. It first carried those adjectives instead
  (see Revisions), and was later removed.

## Needs

| #  | Need                                              |
| -- | ------------------------------------------------- |
| N1 | Store project data in three languages             |
| N2 | A detail page (case study) per project            |
| N3 | Navigation on desktop and mobile                  |
| N4 | Project images                                    |
| N5 | CV download per language                          |
| N6 | A contact form                                    |
| N7 | SEO for every page in every language              |

## Decisions per need

### N1 — Project data

- **Options:** inside the dictionaries · a typed `projects.ts` · MDX files · headless CMS.
- **Decision:** `src/content/projects.ts`, with every translatable field typed as
  `Record<Locale, string>`.
- **Why:** UI texts (dictionaries) and content (projects) change for different reasons and
  stay separate. The type makes a missing translation a compile error. MDX remains the
  upgrade path if case studies grow long. A CMS is overkill for three projects.

### N2 — Case-study pages

- **Decision:** `src/app/[lang]/projects/[slug]/page.tsx` with `generateStaticParams`
  (3 languages × 3 projects = 9 static pages) and a "next project" link that loops.

### N3 — Navigation

- **Decision:** anchor links (`/{lang}#work`, `#about`, `#contact`) with smooth scrolling.
  On small screens a full-screen menu (`MobileMenu`, the only stateful layout piece and
  therefore the only Client Component in the navbar).
- **Why:** a one-page home is what recruiters scan. The navbar stays a Server Component
  and only the interactive part ships JavaScript.

### N4 — Images

- **Decision:** `ProjectCover`, a typographic placeholder, until real screenshots exist.
  It is the single place to switch to `next/image` (screenshots in `public/projects/`).
- **Why:** no screenshots are ready yet, and a designed placeholder looks intentional
  instead of broken.

### N5 — CV

- **Decision:** one PDF per language at `public/cv/cv-{lang}.pdf`, behind the
  `site.cvAvailable` flag in `src/content/site.ts`.
- **Why:** the buttons stay hidden instead of linking to a 404 until the files exist.
- **Superseded by [ADR 010](010-cv-and-content.md):** the CVs are split by role, not by language.

### N6 — Contact form

- **Decision:** for now a `mailto:` form (no backend). Step 7 replaces it with a real
  form that stores messages in a database.
- **Why:** it works today with zero infrastructure, and the note under the button is
  honest about it.

### N7 — SEO

- **Decision:** `generateMetadata` in the `[lang]` layout and in each project page:
  translated title and description, canonical URL and `hreflang` alternates
  (`en`, `es`, `pt`, `x-default`). The base URL comes from `NEXT_PUBLIC_SITE_URL`.

## Design-system changes (fed back to ADR 002)

- New token **`surface-2`** (`#e6e6e0` on paper, `#1a1a1a` on ink) for covers and cards.
  `muted` on it passes AA (5.12:1 and 6.71:1).
- New animation token **`animate-marquee`**, disabled by the reduced-motion rule
  (removed later, see Revisions).

## Revisions

- **2026-11-30 — marquee removed.** Seen in the browser together with the 3D hero (ADR 005),
  the adjectives band added nothing the hero and the About section did not already say, and
  it competed visually with the particle sphere. Removed: the `Marquee` component, the
  `marquee` key in the three dictionaries and the `animate-marquee` token.

## Consequences

- ✅ Every text on the site exists in three languages and is type-checked.
- ✅ All pages are static and pre-rendered.
- ⚠️ Project covers are placeholders until screenshots are added.
- ⚠️ The contact form depends on the visitor's email app until step 7.

## File map

```
src/
├─ content/site.ts              N5 — links, email, CV flag
├─ content/projects.ts          N1 — the three projects, in three languages
├─ components/layout/           N3 — Navbar, MobileMenu, Footer
├─ components/sections/         Hero, Work, ProjectCard, About, Journey, Contact (N6)
├─ components/ui/ProjectCover   N4
├─ app/[lang]/layout.tsx        N7 — metadata and hreflang
└─ app/[lang]/projects/[slug]/  N2, N7
```
