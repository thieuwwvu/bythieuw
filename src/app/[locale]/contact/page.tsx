import { ExternalLink, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button-link";
import { CopyButton } from "@/components/copy-button";
import { PageHero } from "@/components/page-hero";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

const cardClass =
  "grid min-w-0 content-start gap-4 rounded-card border border-border bg-surface p-5 md:p-6.5";
const topics = ["problem", "outcome", "scope"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  return pageMetadata((await params).locale as Locale, "contact");
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "contact" });
  const mailto = `mailto:${site.email}`;

  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} />

      <div className="container-page grid gap-6 pb-(--section) sm:grid-cols-2">
        <article className={cardClass}>
          <Mail aria-hidden="true" size={24} strokeWidth={1.8} className="text-accent" />
          <h2 className="text-h3 font-semibold">Email</h2>
          <a
            href={mailto}
            className="flex min-h-11 w-fit max-w-full items-center text-[1.125rem] font-semibold wrap-anywhere text-accent underline underline-offset-4 select-all hover:text-accent-hover"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={mailto} className="w-full sm:w-auto">
              {t("sendEmail")}
              <Mail aria-hidden="true" size={16} />
            </ButtonLink>
            <CopyButton
              value={site.email}
              labels={{ copy: t("copyEmail"), copied: t("copied"), failed: t("copyFailed") }}
            />
          </div>
        </article>
        <article className={cardClass}>
          <ExternalLink aria-hidden="true" size={24} strokeWidth={1.8} className="text-accent" />
          <h2 className="text-h3 font-semibold">Facebook</h2>
          <p className="text-secondary">{t("facebook")}</p>
          <ButtonLink href={site.facebook} variant="secondary" className="w-full sm:w-fit">
            Facebook
            <ExternalLink aria-hidden="true" size={16} />
          </ButtonLink>
        </article>
      </div>

      <section className="border-t border-border pt-15 pb-20">
        <div className="container-page">
          <h2 className="text-h2 font-semibold">{t("topics.title")}</h2>
          <ul className="mt-6 grid list-disc gap-2.5 pl-5.5 text-secondary">
            {topics.map((key) => (
              <li key={key}>{t(`topics.items.${key}`)}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
