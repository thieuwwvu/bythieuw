import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { ContactCta } from "@/components/contact-cta";
import { Section, ThreeColumns } from "@/components/section";
import { pageHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
import { pageMetadata } from "@/lib/metadata";

const story = ["start", "curiosity", "now", "next"] as const;
const focus = ["work", "business", "research"] as const;
/** Ba từ trong slogan, giữ nguyên ở cả hai ngôn ngữ. */
const method = [
  { key: "build", name: "Build" },
  { key: "explore", name: "Explore" },
  { key: "evolve", name: "Evolve" },
] as const;
const audience = ["efficiency", "business", "explorers"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return pageMetadata((await params).locale as Locale, "about");
}

/**
 * Công cụ chưa có nội dung được duyệt nên chưa hiện (D20). Phần Hợp tác là "Tôi muốn giúp những ai?".
 * Nút chính dẫn đến Projects vì đã có dự án công khai (D19).
 */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });

  return (
    <>
      <section className="border-b border-border py-13 sm:py-16 lg:py-23">
        <div className="container-page grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-16">
          <div>
            <h1 className="max-w-[850px] text-display font-bold">{keepPhrases(t("about.title"))}</h1>
            <p className="mt-6 max-w-[760px] text-lead text-secondary">{t("about.lead")}</p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <ButtonLink href={pageHref(locale, "projects")} size="lg">
                {t("cta.viewProjects")}
                <ArrowRight aria-hidden="true" size={20} />
              </ButtonLink>
              <ButtonLink href={pageHref(locale, "contact")} variant="secondary" size="lg">
                {t("nav.contact")}
                <ArrowRight aria-hidden="true" size={20} />
              </ButtonLink>
            </div>
          </div>
          <Image
            src="/about/portrait.webp"
            alt={t("about.portraitAlt")}
            width={900}
            height={1200}
            loading="eager"
            className="w-full max-w-[420px] rounded-card border border-border"
          />
        </div>
      </section>

      <section className="border-b border-border py-(--section)">
        <div className="container-page grid gap-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-8 lg:gap-16">
          <h2 className="text-h2 font-semibold">{keepPhrases(t("about.story.title"))}</h2>
          <div className="max-w-[720px] space-y-5">
            {story.map((key) => (
              <p key={key}>{t(`about.story.body.${key}`)}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-(--section)">
        <div className="container-page grid gap-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-8 lg:gap-16">
          <h2 className="text-h2 font-semibold">{keepPhrases(t("about.focus.title"))}</h2>
          <div>
            {focus.map((key) => (
              <article key={key} className="border-t border-border py-5.5 last:pb-0">
                <h3 className="text-h3 font-semibold">{t(`about.focus.items.${key}.title`)}</h3>
                <p className="mt-2 text-secondary">{t(`about.focus.items.${key}.body`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section title={t("about.method.title")}>
        <ThreeColumns>
          {method.map(({ key, name }) => (
            <article key={key} className="border-t border-border pt-6">
              <h3 lang="en" className="text-h2 font-semibold">
                {name}
                <span className="text-accent">.</span>
              </h3>
              <p className="mt-3 text-secondary">{t(`about.method.items.${key}`)}</p>
            </article>
          ))}
        </ThreeColumns>
      </Section>

      <Section title={t("about.audience.title")}>
        <ThreeColumns>
          {audience.map((key) => (
            <article key={key} className="border-t border-border pt-6">
              <h3 className="text-h3 font-semibold">
                {keepPhrases(t(`about.audience.items.${key}.title`))}
              </h3>
              <p className="mt-3 text-secondary">{t(`about.audience.items.${key}.body`)}</p>
            </article>
          ))}
        </ThreeColumns>
      </Section>

      <ContactCta locale={locale} />
    </>
  );
}
