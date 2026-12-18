import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getProject, projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { ProjectCover } from "@/components/ui/ProjectCover";

type PageParams = { params: Promise<{ lang: string; slug: string }> };

// One page per project, generated at build time. Combined with the
// [lang] layout this produces 3 languages × N projects = 3N static pages.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(lang)) return {};
  return {
    title: project.title,
    description: project.summary[lang],
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: {
        en: `/en/projects/${slug}`,
        es: `/es/projects/${slug}`,
        pt: `/pt/projects/${slug}`,
      },
    },
  };
}

export default async function ProjectPage({ params }: PageParams) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();

  const dict = await getDictionary(lang);
  const t = dict.project;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length]; // loops back to the first

  return (
    <main>
      <section data-theme="dark" className="bg-surface pt-40 pb-16 text-fg md:pb-24">
        <Container>
          <Link href={`/${lang}#work`} className="font-mono text-label uppercase text-muted hover:text-fg">
            ← {t.back}
          </Link>
          <Label className="mt-16 block">{t.caseStudy} · {project.year}</Label>
          <h1 className="mt-6 text-display font-medium">{project.title}</h1>
          <p className="mt-8 max-w-2xl text-lead text-muted">{project.summary[lang]}</p>

          {/* Facts in a <dl> (term + description pairs, read as such by screen
              readers); the action links sit next to it, outside the list. */}
          <div className="mt-16 grid gap-8 border-t border-line pt-8 lg:grid-cols-4">
            <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-3">
              <div>
                <dt><Label>{t.role}</Label></dt>
                <dd className="mt-3">{t.roleValue}</dd>
              </div>
              <div>
                <dt><Label>{t.stack}</Label></dt>
                <dd className="mt-3">{project.stack.join(" · ")}</dd>
              </div>
              <div>
                <dt><Label>{t.year}</Label></dt>
                <dd className="mt-3">{project.year}</dd>
              </div>
            </dl>
            <div className="flex flex-col items-start gap-3">
              {project.live && <Button href={project.live}>{t.live} ↗</Button>}
              <Button href={project.github} variant="outline">{t.code} ↗</Button>
            </div>
          </div>
        </Container>
      </section>

      <Section theme="light">
        <ProjectCover
          title={project.title}
          stack={project.stack}
          featured
          priority
          image={project.cover && { src: project.cover.src, alt: project.cover.alt[lang] }}
        />

        <div className="mt-24 space-y-24 md:mt-32">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <Label className="md:col-span-4">01 / {t.problem}</Label>
            <p className="text-h2 font-medium md:col-span-8">{project.problem[lang]}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <Label className="md:col-span-4">02 / {t.decisions}</Label>
            <ul className="border-b border-line md:col-span-8">
              {project.decisions.map((decision) => (
                <li key={decision.title.en} className="border-t border-line py-6">
                  <h2 className="text-2xl font-medium tracking-tight">{decision.title[lang]}</h2>
                  <p className="mt-3 text-muted">{decision.text[lang]}</p>
                </li>
              ))}
            </ul>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="grid gap-6 md:grid-cols-12 md:gap-8">
              <Label className="md:col-span-4">03 / {t.gallery}</Label>
              <ul className="flex flex-col gap-8 md:col-span-8">
                {project.gallery.map((image) => (
                  <li key={image.src}>
                    <figure>
                      <Image
                        src={image.src}
                        alt={image.alt[lang]}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 768px) 66vw, 100vw"
                        className="w-full border border-line"
                      />
                      <figcaption className="mt-3 text-sm text-muted">{image.alt[lang]}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <Link href={`/${lang}/projects/${next.slug}`} data-theme="dark" className="group block bg-surface text-fg">
        <Container className="flex items-end justify-between gap-8 py-24">
          <div>
            <Label>{t.next}</Label>
            <p className="mt-5 text-h1 font-medium">{next.title}</p>
          </div>
          <span aria-hidden="true" className="text-h1 text-accent transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-2">→</span>
        </Container>
      </Link>
    </main>
  );
}
