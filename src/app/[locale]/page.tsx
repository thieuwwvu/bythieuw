import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { pageHref, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return pageMetadata((await params).locale as Locale, "home");
}

/** Khung Hero chỉ gồm thông điệp, slogan và CTA đã duyệt trong PROJECT.md và DESIGN.md. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });
  return (
    <section className="container-page min-h-[60vh] py-13 sm:py-16 lg:py-24">
      <h1 className="max-w-[870px] text-display font-bold">{t("brand.message")}</h1>
      <p className="mt-6 text-lead text-secondary">{t("brand.slogan")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={pageHref(locale, "services")} size="lg">
          {t("cta.exploreServices")}
          <ArrowRight aria-hidden="true" size={20} />
        </ButtonLink>
        <ButtonLink href={pageHref(locale, "contact")} variant="secondary" size="lg">
          {t("nav.contact")}
        </ButtonLink>
      </div>
    </section>
  );
}
