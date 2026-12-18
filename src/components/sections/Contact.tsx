import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { cvs, site } from "@/content/site";
import { GrowOnScroll } from "@/components/motion/GrowOnScroll";
import { ContactForm } from "./ContactForm";

export function Contact({ dict }: { dict: Dictionary }) {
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
        </div>
      </div>

      {/* CVs: one row per role. "Open" reads it in the browser, "Download" saves
          the file with its descriptive name (ADR 010). */}
      <div id="cv" className="mt-24 scroll-mt-24">
        <Label>{dict.cv.label}</Label>
        <h3 className="mt-6 text-h2 font-medium">{dict.cv.title}</h3>
        <ul className="mt-10 border-b border-line">
          {cvs.map((cv) => (
            <li key={cv.id} className="grid gap-3 border-t border-line py-6 md:grid-cols-12 md:items-center md:gap-8">
              <p className="text-xl font-medium tracking-tight md:col-span-7">{dict.cv.roles[cv.role]}</p>
              <Label className="md:col-span-2">{dict.cv.languages[cv.language]}</Label>
              <div className="flex gap-6 md:col-span-3 md:justify-end">
                <a href={cv.file} target="_blank" rel="noreferrer" className="hover:text-accent">
                  {dict.cv.open} ↗
                </a>
                <a href={cv.file} download className="text-accent underline underline-offset-4">
                  {dict.cv.download} ↓
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
