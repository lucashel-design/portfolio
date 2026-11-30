import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { cvPath, site } from "@/content/site";
import { GrowOnScroll } from "@/components/motion/GrowOnScroll";

const field =
  "border-0 border-b border-muted bg-transparent py-3 text-lg text-fg outline-offset-4 focus:border-fg";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { contact } = dict;
  return (
    <Section id="contact" theme="dark" className="pb-16">
      <Label>{contact.label}</Label>
      <GrowOnScroll className="mt-6">
        <h2 className="text-display font-medium">{contact.title}</h2>
      </GrowOnScroll>

      <div className="mt-16 grid gap-16 md:grid-cols-2">
        {/* Temporary: a mailto form needs no backend. Step 7 replaces it
            with a real form that stores messages in a database. */}
        <form action={`mailto:${site.email}`} method="post" encType="text/plain" className="flex flex-col gap-7">
          <label className="flex flex-col gap-2 font-mono text-label uppercase text-muted">
            {contact.name}
            <input type="text" name="name" required autoComplete="name" className={field} />
          </label>
          <label className="flex flex-col gap-2 font-mono text-label uppercase text-muted">
            {contact.email}
            <input type="email" name="email" required autoComplete="email" className={field} />
          </label>
          <label className="flex flex-col gap-2 font-mono text-label uppercase text-muted">
            {contact.message}
            <textarea name="message" rows={3} required className={`${field} resize-none`} />
          </label>
          <div className="flex flex-col items-start gap-3">
            <button
              type="submit"
              className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-surface transition-colors duration-(--duration-fast) hover:bg-accent hover:text-paper"
            >
              {contact.send} →
            </button>
            <p className="text-sm text-muted">{contact.formNote}</p>
          </div>
        </form>

        <div className="flex flex-col gap-5 text-lead">
          <Label>{contact.direct}</Label>
          <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn ↗</a>
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-accent">GitHub ↗</a>
          {site.cvAvailable && (
            <a href={cvPath(locale)} className="hover:text-accent">{dict.hero.cv} ↓</a>
          )}
        </div>
      </div>
    </Section>
  );
}
