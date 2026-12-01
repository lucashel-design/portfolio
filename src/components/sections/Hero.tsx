import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { cvPath, site } from "@/content/site";
import { StoryPin } from "./StoryPin";

const chapterText = "max-w-5xl text-[clamp(2.75rem,7vw,7rem)] leading-[0.95] tracking-[-0.04em] font-medium";

// Server Component: renders every chapter as plain HTML (good for SEO and
// for visitors without JavaScript). StoryPin turns them into a scroll story.
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const last = dict.story.length - 1;
  return (
    <StoryPin>
      {/* Chapter 1: the hero itself. CSS-only entrance (hero-rise), so the
          headline is painted immediately and never waits for JS (ADR 008). */}
      <div data-chapter>
        <Label>{dict.hero.role}</Label>
        <h1 className="hero-rise mt-6 text-display font-medium">{dict.hero.title}</h1>
        <div className="hero-rise mt-10 flex flex-col gap-8 [animation-delay:150ms] md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lead text-muted">{dict.hero.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={`/${locale}#work`}>{dict.hero.cta} →</Button>
            {site.cvAvailable && (
              <Button href={cvPath(locale)} variant="outline">
                {dict.hero.cv} ↓
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Chapters 2–4: one statement each. The last one ends with the scroll cue. */}
      {dict.story.map((chapter, i) => (
        <div key={chapter.text} data-chapter>
          <p className={chapterText}>{chapter.text}</p>
          {i === last && (
            // Scroll cue: a round button with a chevron, leading to the projects.
            // StoryPin fades it in after the last statement; the inner span
            // bobs gently (CSS) to say "there is more below".
            <Link
              href={`/${locale}#work`}
              aria-label={dict.hero.scrollHint}
              data-scroll-cue
              className="mt-10 inline-flex size-14 items-center justify-center rounded-full border border-muted text-fg transition-colors duration-(--duration-fast) hover:border-accent hover:text-accent"
            >
              <span className="scroll-cue-bob flex">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </Link>
          )}
        </div>
      ))}
    </StoryPin>
  );
}
