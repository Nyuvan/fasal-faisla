"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sprout, ArrowRight } from "lucide-react";
import type { ActiveLocale } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/locales/en";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  locale: ActiveLocale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/dashboard`, label: dict.nav.dashboard },
    { href: `/${locale}/design-system`, label: "Design System" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-ivory/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 text-forest"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-forest text-ivory-elevated">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial text-lg font-semibold tracking-tight text-forest">
              FasalFaisla
            </span>
            <span className="hidden sm:block text-[11px] text-ink-muted">
              Bihar Agri Intelligence
            </span>
          </div>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-ink-muted"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher currentLocale={locale} />
          <Link
            href={`/${locale}/dashboard`}
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            <span>{dict.nav.dashboard}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-warm bg-ivory-elevated text-ink lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border-warm bg-ivory-elevated px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-ivory-subtle"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/dashboard`}
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonVariants({ variant: "primary", size: "md" }),
                "mt-2 w-full justify-between"
              )}
            >
              <span>{dict.nav.dashboard}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
