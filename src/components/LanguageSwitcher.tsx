"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { locale: current, dict } = useLanguage();
  const pathname = usePathname(); // e.g. "/pt/projects/finance-tracker"

  // Replace only the first URL segment: "/pt/projects" → "/en/projects".
  // The visitor stays on the SAME page, just in another language.
  const pathFor = (locale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <nav aria-label={dict.languageSwitcher.label} className="flex gap-3 text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathFor(locale)}
          aria-current={locale === current ? "true" : undefined}
          className={
            locale === current ? "font-semibold" : "opacity-50 hover:opacity-100"
          }
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
