# 006 — Contact form and database

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The temporary `mailto:` form (ADR 003) depends on the visitor's email app. The real form must
store messages, notify me, resist spam and respect privacy (I live in Spain: GDPR). A
portfolio receives few messages, sometimes none for weeks, which matters for hosting.

## Needs

| #  | Need                                                         |
| -- | ------------------------------------------------------------ |
| N1 | Store messages reliably (source of truth)                    |
| N2 | Be notified of new messages                                  |
| N3 | Validate data in the browser and on the server               |
| N4 | Block spam without bothering people                          |
| N5 | Good UX in three languages, working even without JavaScript  |
| N6 | Privacy: store the minimum, say what it is used for          |

## Decisions per need

### N1 — Database: Neon (PostgreSQL)

| Option | Pros | Cons |
| ------ | ---- | ---- |
| Supabase (already used in Finance Tracker) | Known, friendly dashboard | Free projects pause after a week of low activity and must be restored by hand: the form would break silently |
| **Neon** | Free projects scale to zero and wake up automatically on the next request | One more service to learn |
| No database (email only / Formspree) | Simplest | No history; no database practice |

- Schema written by hand in `db/migrations/001_contact_messages.sql`: primary key, defaults,
  `CHECK` constraints mirroring the server validation, and an index for the rate-limit query.
  The database is the last line of defence.
- Queries use Neon's HTTP driver (`@neondatabase/serverless`) through the `sql` tagged
  template, which sends values as parameters: SQL injection is impossible.

### N2 — Notification: Resend

- An email for every new message, with `replyTo` set to the visitor so "Reply" answers them.
- **Order:** save first, then notify. If the email fails, the message is not lost.
- Uses Resend's test sender (`onboarding@resend.dev`), which only delivers to the account
  owner's address: exactly what a notification needs. A custom domain can come later.

### N3 — Validation: Zod + HTML

- `src/lib/contact/schema.ts`: the same limits as the database. Errors are **codes**
  (`name`, `email`...) that the form translates with the dictionary of the current language.
- HTML attributes (`required`, `type="email"`, `minLength`, `maxLength`) give instant
  feedback in the browser; the server never trusts them.

### N4 — Spam: three silent layers

1. **Honeypot:** a field hidden from people and from the keyboard; bots fill it.
2. **Timing:** submits faster than 3 s after the page loaded are rejected.
3. **Rate limit:** at most 3 messages per hour per visitor, counted in the database.

Bots caught by 1 or 2 receive a fake "success": they learn nothing.

### N5 — UX: Server Action + `useActionState`

- `src/lib/contact/actions.ts` is a Server Action: no separate API route, and the form works
  without JavaScript (progressive enhancement).
- `useActionState` gives the pending state ("Sending…"), field errors with `aria-invalid` and
  `aria-describedby`, a form-level `role="alert"`, and a `role="status"` success message.
- A failed submit returns what the visitor typed, so nothing is erased.

### N6 — Privacy

- Only name, email, message and language are stored.
- The IP is stored as a salted SHA-256 hash, only to count messages for the rate limit.
- A sentence under the button says the data is only used to reply.
- Secrets live in `.env.local` (ignored by Git); `.env.example` documents the variables.

## Verification

Production build in a headless browser, without a database configured:
- invalid email and short message → translated field errors, typed values kept;
- valid data, no `DATABASE_URL` → friendly server error, logged on the server;
- honeypot filled → fake success, nothing stored.

The end-to-end test with Neon and Resend is done once the accounts exist (see below).

## Revisions

- **2026-12-01 — success message scrolls into view.** In the first real test the page
  reloaded and jumped to the top, while still showing "Message sent". Cause: the form was
  submitted before React had taken over the page (in `next dev`, after `npm install` or an
  `.env.local` edit, the first request can trigger a full reload). The browser then used the
  no-JavaScript fallback: a native POST and a full page render with the success state, at the
  top. Fix: the success message scrolls itself into view and takes the focus when it mounts,
  which also runs after such a reload. Verified by blocking the JavaScript on the first load,
  submitting, and letting the response page hydrate: it scrolls back to the message.

## Consequences

- ✅ Messages are stored and I am notified; nothing depends on the visitor's email app.
- ✅ The database practises what the DAM/DAW Databases module teaches (DDL, constraints, indexes).
- ⚠️ Two external services (Neon, Resend) with free-plan limits.
- ⚠️ The first message after a long idle period waits for Neon to wake up (under a second).
