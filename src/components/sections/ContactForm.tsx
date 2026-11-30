"use client";

import { useActionState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { sendContactMessage } from "@/lib/contact/actions";
import type { ContactField, ContactState } from "@/lib/contact/schema";

const field =
  "border-0 border-b bg-transparent py-3 text-lg text-fg outline-offset-4 focus:border-fg aria-invalid:border-accent";
const label = "flex flex-col gap-2 font-mono text-label uppercase text-muted";

export function ContactForm() {
  const { locale, dict } = useLanguage();
  const t = dict.contact;
  const [state, formAction, pending] = useActionState<ContactState, FormData>(sendContactMessage, { status: "idle" });

  // Time when the visitor started: set in the browser after the page loads
  // (never at build time). The server rejects suspiciously fast submits.
  const startedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col gap-4 border-t border-line pt-8">
        <p className="text-h2 font-medium">{t.successTitle}</p>
        <p className="text-muted">{t.successText}</p>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : undefined;
  const invalid = (name: ContactField) => (state.status === "error" && state.fields?.[name]) || undefined;
  const formError = state.status === "error" ? state.error : undefined;

  return (
    <form action={formAction} noValidate={false} className="flex flex-col gap-7">
      <input type="hidden" name="locale" value={locale} />
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      {/* Honeypot: invisible to people and skipped by the keyboard, but bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className={label}>
        {t.name}
        <input
          type="text" name="name" required maxLength={100} autoComplete="name"
          defaultValue={values?.name} aria-invalid={invalid("name")}
          aria-describedby={invalid("name") ? "error-name" : undefined}
          className={`${field} border-muted`}
        />
        {invalid("name") && <span id="error-name" className="normal-case text-accent">{t.errors.name}</span>}
      </label>

      <label className={label}>
        {t.email}
        <input
          type="email" name="email" required maxLength={254} autoComplete="email"
          defaultValue={values?.email} aria-invalid={invalid("email")}
          aria-describedby={invalid("email") ? "error-email" : undefined}
          className={`${field} border-muted`}
        />
        {invalid("email") && <span id="error-email" className="normal-case text-accent">{t.errors.email}</span>}
      </label>

      <label className={label}>
        {t.message}
        <textarea
          name="message" rows={4} required minLength={10} maxLength={5000}
          defaultValue={values?.message} aria-invalid={invalid("message")}
          aria-describedby={invalid("message") ? "error-message" : undefined}
          className={`${field} resize-none border-muted`}
        />
        {invalid("message") && <span id="error-message" className="normal-case text-accent">{t.errors.message}</span>}
      </label>

      {formError && (
        <p role="alert" className="text-accent">
          {formError === "rateLimit" ? t.errors.rateLimit : t.errors.server}
        </p>
      )}

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-surface transition-colors duration-(--duration-fast) hover:bg-accent hover:text-paper disabled:opacity-60"
        >
          {pending ? t.sending : `${t.send} →`}
        </button>
        <p className="text-sm text-muted">{t.privacy}</p>
      </div>
    </form>
  );
}
