import type { Metadata } from "next";
import { ACTIVE_LOCALES } from "@/lib/i18n/config";
import type { ActiveLocale } from "@/types/domain";

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "http://localhost:3000"
  );
}

export interface PageMetadataInput {
  locale: ActiveLocale;
  /** Path without locale prefix, e.g., "/mandi-prices" or "" for home */
  pathname: string;
  title: string;
  description: string;
  /** Set true for private/transactional pages like /dashboard */
  noIndex?: boolean;
}

export function buildPageMetadata({
  locale,
  pathname,
  title,
  description,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const baseUrl = getSiteUrl();
  const normalizedPath =
    pathname === "/" ? "" : pathname.startsWith("/") ? pathname : `/${pathname}`;
  const canonicalUrl = `${baseUrl}/${locale}${normalizedPath}`;

  const languages: Record<string, string> = {};
  for (const loc of ACTIVE_LOCALES) {
    languages[loc] = `${baseUrl}/${loc}${normalizedPath}`;
  }

  return {
    title,
    description,
    alternates: noIndex
      ? undefined
      : {
          canonical: canonicalUrl,
          languages,
        },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: noIndex
      ? undefined
      : {
          title,
          description,
          url: canonicalUrl,
          siteName: "FasalFaisla",
          locale: locale === "hi" ? "hi_IN" : "en_IN",
          type: "website",
        },
  };
}
