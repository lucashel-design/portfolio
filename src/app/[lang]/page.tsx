import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

// Temporary page to test the i18n setup and the design system.
// The real sections come in step 4.
// This is a Server Component: it loads the dictionary directly, no Context needed.
export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main className="flex flex-1 flex-col">
      <Section theme="dark" className="flex flex-1 items-end">
        <LanguageSwitcher />
        <Label className="mt-16 block">{dict.hero.role}</Label>
        <h1 className="mt-6 text-display font-medium">{dict.hero.title}</h1>
        <p className="mt-8 max-w-xl text-lead text-muted">{dict.hero.subtitle}</p>
        <div className="mt-10">
          <Button href={`/${lang}#projects`}>{dict.hero.cta}</Button>
        </div>
      </Section>
    </main>
  );
}
