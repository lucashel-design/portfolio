import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { ProjectCard } from "./ProjectCard";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal } from "@/components/motion/Reveal";

export function Work({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="work" theme="light">
      <Label>{dict.work.label}</Label>
      <RevealText className="mt-6 text-h1 font-medium">{dict.work.title}</RevealText>
      <Reveal className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            featured={i === 0}
            viewLabel={dict.work.viewProject}
          />
        ))}
      </Reveal>
    </Section>
  );
}
