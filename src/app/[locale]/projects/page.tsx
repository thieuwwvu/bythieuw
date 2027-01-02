import { ArrowRight, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { pageHref, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">) {
  return pageMetadata((await params).locale as Locale, "projects");
}

/** Chưa có dự án nào được duyệt nên trang chỉ có trạng thái trống. Danh sách và bộ lọc làm khi có dự án. */
export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero title={t("projects.title")} lead={t("projects.lead")} />

      <section className="container-page pt-4 pb-(--section)">
        <div className="rounded-card border border-border bg-surface p-6 md:p-12">
          <span className="grid size-12 place-items-center rounded-card border border-border text-secondary">
            <Workflow aria-hidden="true" size={26} strokeWidth={1.8} />
          </span>
          <h2 className="mt-5.5 text-h2 font-semibold">{t("projects.empty.title")}</h2>
          <p className="mt-3 max-w-[640px] text-secondary">{t("projects.empty.body")}</p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <ButtonLink
              href={pageHref(locale, "services")}
              size="lg"
              className="max-sm:w-full"
            >
              {t("cta.exploreServices")}
              <ArrowRight aria-hidden="true" size={20} />
            </ButtonLink>
            <ButtonLink
              href={pageHref(locale, "contact")}
              variant="secondary"
              size="lg"
              className="max-sm:w-full"
            >
              {t("nav.contact")}
              <ArrowRight aria-hidden="true" size={20} />
            </ButtonLink>
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
