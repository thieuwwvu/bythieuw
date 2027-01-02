import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { PostDate } from "@/components/post-date";
import { posts } from "@/config/posts";
import { postContent } from "@/content/journal";
import { postHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/journal">) {
  return pageMetadata((await params).locale as Locale, "journal");
}

export default async function JournalPage({ params }: PageProps<"/[locale]/journal">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero title={t("journal.title")} lead={t("journal.lead")} />

      <section className="container-page pt-4 pb-2 lg:pb-8">
        <h2 className="sr-only">{t("journal.list")}</h2>
        <ul className="border-b border-border">
          {posts.map(({ slug, date }) => {
            const { title, summary } = postContent[slug][locale];
            return (
              <li
                key={slug}
                className="group relative grid gap-3 border-t border-border py-8 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent md:grid-cols-[1fr_3fr] md:gap-(--gutter) md:py-10"
              >
                <p className="text-small text-secondary md:pt-1.5">
                  <PostDate locale={locale} date={date} />
                </p>
                <div className="grid max-w-[760px] gap-3">
                  <h3 className="text-h3 font-semibold">
                    <Link
                      href={postHref(locale, slug)}
                      className="outline-none group-hover:text-accent after:absolute after:inset-0"
                    >
                      {keepPhrases(title)}
                    </Link>
                  </h3>
                  <p className="text-secondary">{summary}</p>
                  <p
                    aria-hidden="true"
                    className="mt-1 inline-flex items-center gap-2 text-small font-semibold text-accent"
                  >
                    {t("journal.read")}
                    <ArrowRight size={16} />
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
