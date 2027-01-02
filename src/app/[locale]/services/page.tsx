import { ArrowRight, Check, PanelsTopLeft, SquarePlay, Workflow } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { serviceGroups } from "@/components/service-groups";
import { StepItem } from "@/components/step-item";
import { projects } from "@/config/projects";
import { pageHref, projectHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
import { pageMetadata } from "@/lib/metadata";

const scope = ["first", "second", "third"] as const;
const flow = [
  { key: "input", Icon: SquarePlay },
  { key: "ai", Icon: Workflow },
  { key: "review", Icon: Check },
  { key: "output", Icon: PanelsTopLeft },
] as const;
const steps = ["intake", "assessment", "proposal", "delivery"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/services">) {
  return pageMetadata((await params).locale as Locale, "services");
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "services" });
  const root = await getTranslations({ locale });

  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} />

      <div className="container-page">
        {serviceGroups.map(({ key, Icon }) => (
          <article
            key={key}
            id={key}
            className="grid items-center gap-6 border-b border-border py-10 first:pt-4 sm:grid-cols-2 sm:gap-8 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <div className="min-w-0">
              <Icon aria-hidden="true" size={28} strokeWidth={1.8} className="text-accent" />
              <h2 className="mt-3.5 text-h2 font-semibold">
                {keepPhrases(t(`groups.${key}.title`))}
              </h2>
              <p className="mt-3.5 text-secondary">{t(`groups.${key}.body`)}</p>
              <ul className="mt-5 grid gap-3.5">
                {scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-secondary">
                    <Check aria-hidden="true" size={18} className="mt-1 shrink-0 text-accent" />
                    {t(`groups.${key}.scope.${item}`)}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={pageHref(locale, "contact")}
                variant="secondary"
                className="mt-6 md:mt-8"
              >
                {t("discuss")}
                <ArrowRight aria-hidden="true" size={18} />
              </ButtonLink>
              {projects
                .filter((project) => project.service === key)
                .map(({ slug }) => (
                  <p key={slug} className="mt-3">
                    <Link
                      href={projectHref(locale, slug)}
                      className="inline-flex min-h-11 items-center text-small text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      {root("cta.viewProject")}: {root(`cases.${slug}.title`)}
                    </Link>
                  </p>
                ))}
            </div>
            <div className="min-w-0 rounded-visual border border-border bg-muted p-3 sm:p-6">
              <ol className="mx-auto max-w-[360px]">
                {flow.map(({ key: step, Icon: StepIcon }) => (
                  <li
                    key={step}
                    className="before:mx-auto before:my-2.5 before:block before:h-5.5 before:w-px before:bg-interactive first:before:hidden"
                  >
                    <div className="flex min-h-14.5 items-center gap-3 rounded-control border border-interactive bg-surface px-4 py-3 text-small font-semibold">
                      <StepIcon
                        aria-hidden="true"
                        size={20}
                        strokeWidth={1.8}
                        className="shrink-0 text-accent"
                      />
                      <div className="min-w-0">
                        {t(`flow.${step}`)}
                        <span className="block text-caption font-normal text-secondary">
                          {t(`groups.${key}.flow.${step}`)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>

      <Section title={t("process.title")}>
        <div className="grid gap-x-(--gutter) gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((key, index) => (
            <StepItem
              key={key}
              index={index}
              title={t(`process.items.${key}.title`)}
              body={t(`process.items.${key}.body`)}
            />
          ))}
        </div>
      </Section>

      <ContactCta locale={locale} />
    </>
  );
}
