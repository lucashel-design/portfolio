import Image from "next/image";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <Section id="about" theme="dark">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Label>{about.label}</Label>
          {/* Black and white like the rest of the site; colour comes back on hover. */}
          <div className="relative mt-8 aspect-4/5 max-w-xs overflow-hidden md:mt-12">
            <Image
              src="/about/kitchen.webp"
              alt={about.photoAlt}
              width={900}
              height={1125}
              sizes="(min-width: 768px) 30vw, 320px"
              className="h-full w-full object-cover grayscale transition-[filter] duration-(--duration-base) ease-out-expo hover:grayscale-0"
            />
          </div>
        </div>
        <div className="md:col-span-8">
          <RevealText className="text-h2 font-medium">{about.title}</RevealText>
          <div className="mt-10 max-w-2xl space-y-6 text-lead text-muted">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <Label>{about.toolboxLabel}</Label>
              <ul className="mt-4 leading-loose">
                {about.toolbox.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
            <div>
              <Label>{about.languagesLabel}</Label>
              <ul className="mt-4 leading-loose">
                {about.languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
