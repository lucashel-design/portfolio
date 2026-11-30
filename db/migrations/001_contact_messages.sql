-- 001 — Contact messages
-- Run once in the Neon SQL Editor (Dashboard → SQL Editor → paste → Run).
-- See docs/decisions/006-contact-form.md for the reasoning.

create table if not exists contact_messages (
  -- gen_random_uuid() is built into PostgreSQL 13+: no extension needed.
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null    default now(),

  -- The same limits as the server validation (src/lib/contact/schema.ts).
  -- The database is the last line of defence: it rejects invalid data even if
  -- a bug lets it through the application.
  name       text        not null check (char_length(name) between 1 and 100),
  email      text        not null check (char_length(email) <= 254 and email like '%_@_%'),
  message    text        not null check (char_length(message) between 10 and 5000),
  locale     text        not null check (locale in ('en', 'es', 'pt')),

  -- SHA-256 of the visitor's IP plus a secret salt: enough to count messages
  -- per visitor (rate limit), impossible to turn back into the real IP.
  ip_hash    text        not null,

  -- For you, when reading messages: new → read → replied.
  status     text        not null default 'new' check (status in ('new', 'read', 'replied'))
);

-- Speeds up the rate-limit query ("messages from this IP in the last hour").
create index if not exists contact_messages_ip_recent_idx
  on contact_messages (ip_hash, created_at desc);

-- Useful queries (do not run them as part of the migration):
--   select created_at, name, email, left(message, 80) from contact_messages
--   where status = 'new' order by created_at desc;
--
--   update contact_messages set status = 'replied' where id = '...';
