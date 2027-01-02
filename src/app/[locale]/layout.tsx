import { getTranslations } from "next-intl/server";
import { Document } from "@/components/document";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { locales, type Locale } from "@/i18n/routing";
import { baseMetadata, baseViewport } from "@/lib/metadata";

export const metadata = baseMetadata;
export const viewport = baseViewport;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "nav" });
  return (
    <Document lang={locale}>
      <a
        href="#main"
        className="absolute top-2 left-2 z-30 -translate-y-[200%] rounded-control bg-background px-4 py-2 focus:translate-y-0"
      >
        {t("skip")}
      </a>
      <SiteHeader locale={locale} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </Document>
  );
}
