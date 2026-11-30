import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { cvPath, site } from "@/content/site";
import { GrowOnScroll } from "@/components/motion/GrowOnScroll";
import { ContactForm } from "./ContactForm";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { contact } = dict;
  return (
    <Section id="contact" theme="dark" className="pb-16">
      <Label>{contact.label}</Label>
      <GrowOnScroll className="mt-6">
        <h2 className="text-display font-medium">{contact.title}</h2>
      </GrowOnScroll>

      <div className="mt-16 grid gap-16 md:grid-cols-2">
        <ContactForm />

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
