import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

// The home page only composes sections. Each section owns its layout,
// and every text comes from the dictionary of the current language.
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main>
      <Hero locale={lang} dict={dict} />
      <Marquee dict={dict} />
      <Work locale={lang} dict={dict} />
      <About dict={dict} />
      <Journey dict={dict} />
      <Contact locale={lang} dict={dict} />
    </main>
  );
}
