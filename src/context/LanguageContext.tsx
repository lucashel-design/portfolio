"use client";
// "use client" = this file runs in the browser. React Context only exists there.

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type LanguageContextValue = {
  locale: Locale;
  dict: Dictionary;
};

// Starts as null so we can detect usage outside the Provider.
const LanguageContext = createContext<LanguageContextValue | null>(null);

// The "Wi-Fi router": every client component inside it receives the language.
export function LanguageProvider({
  locale,
  dict,
  children,
}: LanguageContextValue & { children: ReactNode }) {
  return (
    <LanguageContext.Provider value={{ locale, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook: components call useLanguage() instead of useContext(...).
// If the Provider is missing, the error explains exactly what happened.
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}
