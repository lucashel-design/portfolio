// Single source of truth: the languages this site supports.
// `as const` makes TypeScript treat this as the fixed tuple ["en", "es", "pt"],
// not as a generic string[].
export const locales = ["en", "es", "pt"] as const;

// Type derived from the list: "en" | "es" | "pt".
// Adding "fr" above updates this type automatically.
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Cookie where the visitor's language choice is remembered.
export const LOCALE_COOKIE = "NEXT_LOCALE";

// Type guard: besides returning true/false, it tells TypeScript that
// when it returns true, `value` is a valid Locale.
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
