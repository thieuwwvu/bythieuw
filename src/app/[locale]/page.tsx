import { ArrowRight, PanelsTopLeft, SquarePlay, Workflow } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { ContactCta } from "@/components/contact-cta";
import { Section, ThreeColumns } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { pageHref, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

const flow = [
  { key: "problem", Icon: SquarePlay },
  { key: "process", Icon: Workflow },
  { key: "solution", Icon: PanelsTopLeft },
] as const;
const problems = ["content", "operations", "repetition"] as const;
/** key cũng là id của nhóm tương ứng trên trang Services (T4). */
const services = [
  { key: "content", Icon: SquarePlay },
  { key: "management", Icon: PanelsTopLeft },
  { key: "workflow", Icon: Workflow },
] as const;
const steps = ["intake", "proposal", "delivery"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return pageMetadata((await params).locale as Locale, "home");
}

/**
 * Chưa có dự án nào được duyệt, nên chưa có khối dự án nổi bật và AI Lab preview,
 * và CTA phụ của Hero là Liên hệ (D15).
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });
  const servicesHref = pageHref(locale, "services");
  const contactHref = pageHref(locale, "contact");

  return (
    <>
      <section className="border-b border-border py-13 sm:py-16 lg:py-24">
        <div className="container-page grid gap-7 md:gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-[870px] text-display font-bold">{t("brand.message")}</h1>
            <p className="mt-4.5 max-w-[680px] text-lead text-secondary md:mt-6">
              {t("home.lead")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <ButtonLink href={servicesHref} size="lg">
                {t("cta.exploreServices")}
                <ArrowRight aria-hidden="true" size={20} />
              </ButtonLink>
              <ButtonLink href={contactHref} variant="secondary" size="lg">
                {t("nav.contact")}
                <ArrowRight aria-hidden="true" size={20} />
              </ButtonLink>
            </div>
          </div>
          <ol className="grid grid-cols-3 gap-2 border-t border-border pt-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border lg:border-t-0 lg:border-l lg:py-3 lg:pl-7">
            {flow.map(({ key, Icon }) => (
              <li
                key={key}
                className="flex flex-col gap-2 py-2 text-small font-semibold md:flex-row md:items-center md:gap-3 lg:py-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-control border border-border text-accent">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                </span>
                {t(`home.flow.${key}`)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section title={t("home.problems.title")}>
        <ThreeColumns>
          {problems.map((key) => (
            <article key={key} className="border-t border-border pt-5">
              <h3 className="text-h3 font-semibold">{t(`home.problems.items.${key}.title`)}</h3>
              <p className="mt-2 text-secondary">{t(`home.problems.items.${key}.body`)}</p>
            </article>
          ))}
        </ThreeColumns>
      </Section>

      <Section title={t("home.services.title")} lead={t("home.services.lead")}>
        <ThreeColumns>
          {services.map(({ key, Icon }) => (
            <ServiceCard
              key={key}
              Icon={Icon}
              title={t(`home.services.items.${key}.title`)}
              body={t(`home.services.items.${key}.body`)}
              href={`${servicesHref}#${key}`}
              linkLabel={t("cta.viewDetails")}
            />
          ))}
        </ThreeColumns>
      </Section>

      <Section title={t("home.process.title")}>
        <ThreeColumns>
          {steps.map((key, index) => (
            <article key={key} className="border-t border-border pt-5">
              <p aria-hidden="true" className="font-mono text-caption font-medium text-accent">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-h3 font-semibold">{t(`home.process.items.${key}.title`)}</h3>
              <p className="mt-2.5 text-secondary">{t(`home.process.items.${key}.body`)}</p>
            </article>
          ))}
        </ThreeColumns>
      </Section>

      <section className="border-b border-border py-(--section)">
        <div className="container-page grid gap-6 sm:grid-cols-2 sm:gap-10">
          <h2 className="text-h2 font-semibold">{t("home.about.title")}</h2>
          <div className="text-lead text-secondary">
            <p>{t("home.about.body")}</p>
            <p className="mt-4">
              <Link
                href={pageHref(locale, "about")}
                className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                {t("home.about.link")}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ContactCta
        title={t("home.contact.title")}
        body={t("home.contact.body")}
        href={contactHref}
        linkLabel={t("nav.contact")}
      />
    </>
  );
}
