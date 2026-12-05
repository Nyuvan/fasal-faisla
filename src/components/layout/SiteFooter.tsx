import Link from "next/link";
import type { ActiveLocale } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/locales/en";

interface SiteFooterProps {
  locale: ActiveLocale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className="border-t border-border-warm bg-forest text-ivory-elevated">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-editorial text-xl font-semibold text-ivory">
              FasalFaisla
            </p>
            <p className="mt-2 text-sm text-sage leading-relaxed">
              {dict.brand.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-harvest">
              Available Now
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/85">
              <li>
                <Link href={`/${locale}`} className="hover:text-ivory">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/dashboard`} className="hover:text-ivory">
                  {dict.nav.dashboard}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/design-system`}
                  className="hover:text-ivory"
                >
                  Design System
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-harvest">
              Planned Modules
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/65">
              <li>{dict.nav.mandiPrices} (Planned)</li>
              <li>{dict.nav.profitCalculator} (Planned)</li>
              <li>{dict.nav.storageCalculator} (Planned)</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-harvest">
              Planned Guides &amp; Info
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/65">
              <li>{dict.nav.crops} (Planned)</li>
              <li>{dict.nav.guides} (Planned)</li>
              <li>{dict.nav.dataSources} (Planned)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-sage sm:flex-row sm:items-center sm:justify-between">
          <p>
            Financial totals are computed deterministically. AI assists only with
            explanations and negotiation guidance.
          </p>
          <p>Bihar, India • EN / हिन्दी (Bhojpuri planned)</p>
        </div>
      </div>
    </footer>
  );
}
