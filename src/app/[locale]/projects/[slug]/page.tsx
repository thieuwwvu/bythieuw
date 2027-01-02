import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ContactCta } from "@/components/contact-cta";
import { ProjectCover } from "@/components/project-cover";
import { projectImage, projects } from "@/config/projects";
import { site } from "@/config/site";
import { pageHref, projectHref, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function load({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const project = projects.find((item) => item.slug === slug) ?? notFound();
  const t = await getTranslations({ locale });
  return { locale, project, t };
}

export async function generateMetadata(props: Props) {
  const { locale, project, t } = await load(props);
  return buildMetadata({
    locale,
    title: `${t(`cases.${project.slug}.title`)} — ${site.name}`,
    description: t(`cases.${project.slug}.summary`),
    href: (target) => projectHref(target, project.slug),
  });
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-[760px] pb-9 md:pb-12">
      <h2 className="text-h2 font-semibold">{title}</h2>
      <div className="mt-4 grid gap-4 text-secondary">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage(props: Props) {
  const { locale, project, t } = await load(props);
  const base = `cases.${project.slug}` as const;
  const meta = [
    ["group", project.group],
    ["classification", project.classification],
    ["status", project.status],
    ["builtWith", project.builtWith],
  ] as const;

  return (
    <>
      <section className="container-page pt-6.5 pb-7 md:pt-12 md:pb-11">
        <Link
          href={pageHref(locale, "projects")}
          className="inline-flex min-h-11 items-center gap-2 text-small text-secondary hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" size={18} />
          {t("case.back")}
        </Link>
        <h1 className="mt-5 max-w-[920px] text-display font-bold">{t(`${base}.title`)}</h1>
        <p className="mt-5 max-w-[760px] text-lead text-secondary">{t(`${base}.summary`)}</p>
        <dl className="mt-7.5 grid grid-cols-2 gap-4.5 border-y border-border py-5 md:grid-cols-4">
          {meta.map(([key, value]) => (
            <div key={key} className="min-w-0">
              <dt className="text-caption text-secondary">{t(`case.${key}`)}</dt>
              <dd lang="en" className="mt-2 font-semibold">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <ProjectCover
          project={project}
          priority
          className="mt-6 aspect-16/10 rounded-card sm:aspect-16/9 md:max-h-[560px] md:w-full md:px-[14%]"
        />
      </section>

      <article className="container-page border-b border-border pt-7 pb-7 md:pt-12 md:pb-16">
        <Block title={t("case.problem")}>
          <p>{t(`${base}.problem`)}</p>
        </Block>
        <Block title={t("case.approach")}>
          <p>{t(`${base}.approach`)}</p>
        </Block>
        <Block title={t("case.solution")}>
          <p>{t(`${base}.solution`)}</p>
          <dl className="grid gap-x-(--gutter) sm:grid-cols-2">
            {project.features.map((key) => (
              <div key={key} className="border-t border-border py-4">
                <dt className="font-semibold text-primary">{t(`${base}.features.${key}.title`)}</dt>
                <dd className="mt-1">{t(`${base}.features.${key}.body`)}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <section className="mx-auto max-w-[960px] pb-9 md:pb-12">
          <h2 className="mx-auto max-w-[760px] text-h2 font-semibold">{t("case.gallery")}</h2>
          <div className="mt-6 grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6">
            {project.gallery.map((name, index) => (
              <figure
                key={name}
                className={index === 0 ? "col-span-2 sm:row-span-2" : undefined}
              >
                <Image
                  src={projectImage(project, name)}
                  alt={t(`${base}.images.${name}.alt`)}
                  width={720}
                  height={1332}
                  className="h-auto w-full rounded-card border border-border"
                />
                <figcaption className="mt-2 text-caption text-secondary">
                  {t(`${base}.images.${name}.caption`)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Block title={t("case.current")}>
          <p>{t(`${base}.current`)}</p>
          <p>{t(`${base}.limitsLead`)}</p>
          <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
            {project.limits.map((key) => (
              <li key={key}>{t(`${base}.limits.${key}`)}</li>
            ))}
          </ul>
          <p>{t(`${base}.results`)}</p>
        </Block>
        <Block title={t("case.next")}>
          <p>{t(`${base}.next`)}</p>
        </Block>
      </article>

      <ContactCta locale={locale} />
    </>
  );
}
