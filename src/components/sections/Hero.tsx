import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { cvPath, site } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal } from "@/components/motion/Reveal";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section data-theme="dark" className="flex min-h-svh items-end bg-surface pt-32 pb-16 text-fg md:pb-24">
      <Container>
        <Label>{dict.hero.role}</Label>
        <RevealText as="h1" trigger="load" className="mt-6 text-display font-medium">
          {dict.hero.title}
        </RevealText>
        <Reveal className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lead text-muted">{dict.hero.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={`/${locale}#work`}>{dict.hero.cta} →</Button>
            {site.cvAvailable && (
              <Button href={cvPath(locale)} variant="outline">
                {dict.hero.cv} ↓
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
