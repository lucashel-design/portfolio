import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

// Temporary page to test the i18n setup. The real design comes in later steps.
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
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <LanguageSwitcher />
      <p className="text-sm uppercase tracking-widest opacity-60">{dict.hero.role}</p>
      <h1 className="text-5xl font-light">{dict.hero.title}</h1>
      <p className="text-lg opacity-70">{dict.hero.subtitle}</p>
    </main>
  );
}
