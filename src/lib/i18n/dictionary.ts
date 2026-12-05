import type { Locale } from "@/types/domain";
import { resolveActiveLocale } from "./config";
import { en, type Dictionary } from "./locales/en";
import { hi } from "./locales/hi";

const DICTIONARIES = {
  en,
  hi,
} as const;

export function getDictionary(locale: Locale | string | undefined): Dictionary {
  const active = resolveActiveLocale(locale);
  return DICTIONARIES[active] ?? en;
}
