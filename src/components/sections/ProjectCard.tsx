import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/content/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Label } from "@/components/ui/Label";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  featured?: boolean;
  viewLabel: string;
};

// The whole card is one link: a big click target, read as a single item.
export function ProjectCard({ project, locale, featured = false, viewLabel }: ProjectCardProps) {
  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className={`group flex flex-col gap-5 ${featured ? "md:col-span-2" : ""}`}
    >
      <ProjectCover
        title={project.title}
        stack={project.stack}
        featured={featured}
        image={project.cover && { src: project.cover.src, alt: project.cover.alt[locale] }}
      />
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5">
        <h3 className={`font-medium tracking-tight ${featured ? "text-h2" : "text-2xl"}`}>{project.title}</h3>
        <Label className="shrink-0 transition-colors group-hover:text-accent">{viewLabel} →</Label>
      </div>
      <p className="max-w-2xl text-muted">{project.summary[locale]}</p>
    </Link>
  );
}
