"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

// Full-screen menu for small screens. It is a Client Component because it
// has state (open / closed); the rest of the Navbar stays on the server.
export function MobileMenu() {
  const { locale, dict } = useLanguage();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = [
    { href: `/${locale}#work`, label: dict.nav.work },
    { href: `/${locale}#about`, label: dict.nav.about },
    { href: `/${locale}#contact`, label: dict.nav.contact },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={dict.nav.openMenu}
        className="flex size-11 items-center justify-center rounded-full border border-fg"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 6h14M2 12h14" />
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.openMenu}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed inset-0 z-50 flex flex-col bg-surface px-(--space-gutter) py-6 text-fg"
        >
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={close}
              aria-label={dict.nav.closeMenu}
              autoFocus
              className="flex size-11 items-center justify-center rounded-full border border-fg"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3l12 12M15 3L3 15" />
              </svg>
            </button>
          </div>
          <nav aria-label={dict.nav.home} className="mt-auto flex flex-col gap-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} className="text-h1 font-medium">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
