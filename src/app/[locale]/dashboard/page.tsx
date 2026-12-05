import type { Metadata } from "next";
import { resolveActiveLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FarmerDashboard } from "@/components/dashboard/FarmerDashboard";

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
    pathname: "/dashboard",
    title: isHi ? "किसान डैशबोर्ड — फसलफैसला" : "Farmer Dashboard — FasalFaisla",
    description: isHi
      ? "खरीदार भाव तुलना और शुद्ध कमाई कैलकुलेटर।"
      : "Compare buyer offers and calculate real net crop earnings.",
    noIndex: true,
  });
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveActiveLocale(rawLocale);
  return <FarmerDashboard locale={locale} />;
}
