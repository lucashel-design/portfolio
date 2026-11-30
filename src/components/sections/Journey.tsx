import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";

export function Journey({ dict }: { dict: Dictionary }) {
  return (
    <Section theme="light">
      <Label>{dict.journey.label}</Label>
      <Reveal as="ol" stagger={0.1} className="mt-12 border-b border-line md:mt-16">
        {dict.journey.items.map((item) => (
          <li key={item.title} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8">
            <Label className="md:col-span-3 md:pt-2">{item.period}</Label>
            <h3 className="text-2xl font-medium tracking-tight md:col-span-5">{item.title}</h3>
            <p className="text-muted md:col-span-4">{item.text}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
