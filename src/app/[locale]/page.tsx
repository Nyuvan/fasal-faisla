import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Scale, TrendingUp } from "lucide-react";
import { resolveActiveLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProvenanceBadge } from "@/components/financial/ProvenanceBadge";
import { MoneyDisplay } from "@/components/financial/MoneyDisplay";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveActiveLocale(rawLocale);
  const isHi = locale === "hi";

  return buildPageMetadata({
    locale,
    pathname: "",
    title: isHi
      ? "फसलफैसला — बिहार के किसानों के लिए असली शुद्ध कमाई का हिसाब"
      : "FasalFaisla — Real Net Crop Earnings for Bihar Farmers",
    description: isHi
      ? "खरीदारों के भाव की तुलना करें, मंडी खर्च व कटौती घटाकर असली शुद्ध कमाई जानें।"
      : "Compare buyer offers, account for transport and mandi deductions, and see your real net crop earnings in Bihar.",
  });
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveActiveLocale(rawLocale);
  const dict = getDictionary(locale);
  const isHi = locale === "hi";

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
      <section className="grid items-center gap-8 border-b border-border-warm pb-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <ProvenanceBadge sourceType="official_govt" />
            <ProvenanceBadge sourceType="manual_entry" />
          </div>

          <h1 className="font-editorial text-3xl font-medium leading-tight text-ink sm:text-5xl">
            {isHi
              ? "सिर्फ मंडी भाव नहीं, हर खर्च घटाकर अपनी असली कमाई जानें।"
              : "Know Your Real Net Crop Earnings — Before You Sell."}
          </h1>

          <p className="max-w-2xl text-base text-ink-muted leading-relaxed sm:text-lg">
            {isHi
              ? "फसलफैसला बिहार के किसानों को अलग-अलग खरीदारों के भाव, ढुलाई, आढ़त और नमी कटौती का सटीक हिसाब लगाकर सही फैसला लेने में मदद करता है।"
              : "FasalFaisla helps farmers in Bihar compare buyer offers after transport, loading, mandi commission, and moisture deductions—with transparent math and clear AI explanations."}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/${locale}/dashboard`}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              <span>{dict.nav.dashboard}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Card className="border-harvest bg-ivory-elevated lg:col-span-5">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">
                {isHi ? "उदाहरण: 50 क्विंटल धान तुलना" : "Example: 50 Quintals Paddy"}
              </CardTitle>
              <ProvenanceBadge sourceType="demo_data" label={dict.provenance.demo_data} />
            </div>
            <CardDescription>
              {isHi
                ? "ज़्यादा रेट हमेशा ज़्यादा शुद्ध कमाई नहीं देता।"
                : "A higher headline price does not always mean higher cash in hand."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-md border border-harvest/60 bg-harvest-soft/45 p-3.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-harvest-ink">
                  {isHi ? "PACS / MSP (बेहतर विकल्प)" : "PACS / MSP (Best Net)"}
                </p>
                <p className="text-xs text-ink-muted">₹2,350/qtl • ₹2,000 costs</p>
              </div>
              <MoneyDisplay amount={115500} size="lg" tone="forest" />
            </div>
            <div className="flex items-center justify-between rounded-md border border-border-warm bg-ivory p-3.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {isHi ? "मंडी आढ़तिया" : "Mandi Arhatiya"}
                </p>
                <p className="text-xs text-ink-muted">₹2,400/qtl • ₹9,904 deductions</p>
              </div>
              <MoneyDisplay amount={110096} size="lg" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <Scale className="h-5 w-5 text-forest" aria-hidden="true" />
            <CardTitle className="mt-2">
              {isHi ? "सटीक शुद्ध हिसाब" : "Deterministic Net Math"}
            </CardTitle>
            <CardDescription>
              {isHi
                ? "तौल कटौती, नमी, आढ़त और ढुलाई की गणना बिना AI के सटीक रूप से होती है।"
                : "Weighing loss, moisture, commission, and transport are calculated deterministically—never guessed by AI."}
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <TrendingUp className="h-5 w-5 text-forest" aria-hidden="true" />
            <CardTitle className="mt-2">
              {isHi ? "स्पष्ट डेटा स्रोत" : "Honest Market Provenance"}
            </CardTitle>
            <CardDescription>
              {isHi
                ? "सरकारी मंडी भाव, खरीदार का दर्ज भाव और डेमो डेटा हमेशा अलग लेबल के साथ दिखते हैं।"
                : "Official government mandi rates, manual buyer offers, and demonstration data are always clearly labeled."}
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Calculator className="h-5 w-5 text-forest" aria-hidden="true" />
            <CardTitle className="mt-2">
              {isHi ? "भंडारण व भुगतान समय" : "Storage & Payment Timing"}
            </CardTitle>
            <CardDescription>
              {isHi
                ? "गोदाम किराया, सूखने से नुकसान और भुगतान में देरी का असर भी तुरंत देखें।"
                : "Evaluate warehouse rent, weight shrinkage, break-even price, and buyer payment timelines."}
            </CardDescription>
          </CardHeader>
        </Card>
      </section>
    </div>
  );
}
