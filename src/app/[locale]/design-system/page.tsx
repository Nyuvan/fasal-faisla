import type { Metadata } from "next";
import { resolveActiveLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { DesignSystemShowcase } from "@/components/design-system/DesignSystemShowcase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale: resolveActiveLocale(locale),
    pathname: "/design-system",
    title: "Design System — FasalFaisla",
    description: "FasalFaisla design tokens, typography, financial components, and UI primitives.",
    noIndex: true,
  });
}

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
