import type { Locale } from "./config";
import en from "./dictionaries/en.json";

// English is the template: the Dictionary type is inferred from en.json.
export type Dictionary = typeof en;

// Each language is loaded only when requested (dynamic import),
// so a Spanish visitor never downloads the Portuguese texts.
// Record<Locale, ...> requires all three languages, and each file must
// match the shape of en.json: if es.json is missing a key, TypeScript
// reports an error right here.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  es: () => import("./dictionaries/es.json").then((m) => m.default),
  pt: () => import("./dictionaries/pt.json").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
