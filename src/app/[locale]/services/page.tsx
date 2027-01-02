import { getTranslations } from "next-intl/server";
import { PageTitle } from "@/components/page-title";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">) {
  return pageMetadata((await params).locale as Locale, "services");
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "nav" });
  return <PageTitle>{t("services")}</PageTitle>;
}
