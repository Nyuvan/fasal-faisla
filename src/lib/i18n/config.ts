import type { ActiveLocale, Locale } from "@/types/domain";

export const ACTIVE_LOCALES: readonly ActiveLocale[] = ["en", "hi"] as const;
export const PLANNED_LOCALES: readonly Locale[] = ["bho"] as const;
export const DEFAULT_LOCALE: ActiveLocale = "en";

export const LOCALE_LABELS: Record<Locale, { label: string; nativeLabel: string }> = {
  en: { label: "English", nativeLabel: "English" },
  hi: { label: "Hindi", nativeLabel: "हिन्दी" },
  bho: { label: "Bhojpuri (Coming Soon)", nativeLabel: "भोजपुरी" },
};

/**
 * Fallback chain prepared for Bhojpuri ('bho' -> 'hi' -> 'en')
 */
export const LOCALE_FALLBACK_CHAIN: Record<Locale, ActiveLocale[]> = {
  en: ["en"],
  hi: ["hi", "en"],
  bho: ["hi", "en"],
};

export function isActiveLocale(value: string): value is ActiveLocale {
  return (ACTIVE_LOCALES as readonly string[]).includes(value);
}

export function resolveActiveLocale(value: string | undefined): ActiveLocale {
  if (value && isActiveLocale(value)) {
    return value;
  }
  if (value === "bho") {
    return "hi";
  }
  return DEFAULT_LOCALE;
}
