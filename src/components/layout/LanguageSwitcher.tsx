"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { ACTIVE_LOCALES, LOCALE_LABELS } from "@/lib/i18n/config";
import type { ActiveLocale } from "@/types/domain";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  currentLocale: ActiveLocale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;

  const buildTargetHref = (targetLocale: ActiveLocale) => {
    const segments = pathname.split("/");
    if (segments.length > 1 && (segments[1] === "en" || segments[1] === "hi")) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
  };

  return (
    <div
      className="inline-flex items-center rounded-md border border-border-warm bg-ivory-elevated p-0.5"
      aria-label="Language selector"
    >
      <Languages className="mx-1.5 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
      {ACTIVE_LOCALES.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={buildTargetHref(loc)}
            className={cn(
              "rounded px-2 py-1 text-xs font-medium transition-colors",
              active
                ? "bg-forest text-ivory-elevated"
                : "text-ink-muted hover:text-ink"
            )}
          >
            {LOCALE_LABELS[loc].nativeLabel}
          </Link>
        );
      })}
    </div>
  );
}
