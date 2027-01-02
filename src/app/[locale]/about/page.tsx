import { getTranslations } from "next-intl/server";
import { PageTitle } from "@/components/page-title";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return pageMetadata((await params).locale as Locale, "about");
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "nav" });
  return <PageTitle>{t("about")}</PageTitle>;
}
