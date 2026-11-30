import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

// Sits on top of the first (dark) section of every page, so it is themed dark.
export function Navbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header data-theme="dark" className="absolute inset-x-0 top-0 z-40 text-fg">
      <Container className="flex h-20 items-center justify-between">
        <Link href={`/${locale}`} aria-label={dict.nav.home} className="font-mono text-label uppercase">
          Lucas Helfensteller
        </Link>

        <nav aria-label={dict.nav.home} className="hidden gap-8 text-sm text-muted md:flex">
          <Link href={`/${locale}#work`} className="transition-colors hover:text-fg">{dict.nav.work}</Link>
          <Link href={`/${locale}#about`} className="transition-colors hover:text-fg">{dict.nav.about}</Link>
          <Link href={`/${locale}#contact`} className="transition-colors hover:text-fg">{dict.nav.contact}</Link>
        </nav>

        <div className="hidden md:block">
          <LanguageSwitcher />
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
