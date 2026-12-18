# 010 — CVs for recruiters and content aligned with the CV

- **Status:** Accepted
- **Date:** 2026-12-18
- **Supersedes:** ADR 003, N5 (one CV per language)

## Context

The CVs are ready in `public/cv/`, but they are split by **role**, not by language:
Junior Frontend Developer (EN), Technical Support / Implementation (EN) and the same
support CV in Spanish. ADR 003 planned one PDF per site language behind a
`cvAvailable` flag, so that design no longer fits.

The site text had also drifted from the CV: Spanish level, education dates, toolbox,
a single "Before" line for ten years of kitchen work, outdated Breakpoint numbers and two
projects that are not in the CV.

## Needs

| #  | Need |
| -- | ---- |
| N1 | A recruiter finds the CV for their role in a few seconds |
| N2 | The CV can be read in the browser and downloaded with a clear file name |
| N3 | The same CVs in every site language |
| N4 | The site never contradicts the CV a recruiter has just read |

## Options

| Option | Verdict |
| ------ | ------- |
| A. One button per site language (ADR 003) | Rejected: the CVs are per role; the Portuguese page would have none |
| **B. A CV block in Contact, linked from the hero** | **Chosen**: stays on the one-page layout, shows every CV in every language, the recruiter picks the role |
| C. A separate `/[lang]/cv` page with an embedded preview | Rejected: one more click, and PDF previews work badly on phones |

## Decisions

1. **Data:** `cvs` in `src/content/site.ts` (file, role, language). Role and language
   names come from the dictionary (`dict.cv`), so the list is typed and translated.
2. **Block:** `#cv` at the end of Contact, one row per CV: role, language, "Open ↗"
   (new tab) and "Download ↓" (`download` attribute, keeps the descriptive file name).
3. **Hero:** the outline button now goes to `#cv` instead of downloading one file.
4. **Content:** the CV is the source of truth. About, toolbox (plus Supabase), languages
   (Spanish C1), journey (each role with dates) and Breakpoint (21 ADRs, 101 tests and
   how it was built with AI) follow it, in the three languages. Projects not in the CV
   (Lucca.Fuerte Cocina, Project Planner AI) were removed from the site.
5. **Privacy:** the public PDFs carry email, LinkedIn and GitHub, but no phone number.

## Consequences

- Positive: one place to add a CV (one line in `cvs` + the PDF); the site and the CV
  tell the same story.
- Negative: every CV change must be mirrored on the site by hand. With two projects, the
  second card sits alone in its row on wide screens.
- Later: add the KDS project once it has a demo; a Portuguese CV can be added as one more row.
