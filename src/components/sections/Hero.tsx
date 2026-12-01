import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { cvPath, site } from "@/content/site";
import { HeroScene } from "@/components/three/HeroScene";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section data-theme="dark" className="relative flex min-h-svh items-end overflow-hidden bg-surface pt-32 pb-16 text-fg md:pb-24">
      <HeroScene />
      <Container className="relative">
        <Label>{dict.hero.role}</Label>
        {/* CSS-only entrance (hero-rise): the text is painted immediately and
            slides into place, so it never waits for JavaScript (ADR 008). */}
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
      </Container>
    </section>
  );
}
