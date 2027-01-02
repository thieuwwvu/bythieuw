import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ContactCta } from "@/components/contact-cta";
import { ProjectCover } from "@/components/project-cover";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { ZoomableImage } from "@/components/zoomable-image";
import { projectImage, projectImageSize, projects } from "@/config/projects";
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
  /** Câu chữ của dự án. check:export báo lỗi nếu thiếu khóa nào. */
  const text = (key: string) => t(`cases.${project.slug}.${key}` as `cases.${typeof project.slug}.title`);
  /** Tách đoạn theo dòng trống. Chỉ solutionMore và results được phép thiếu. */
  const optional = ["solutionMore", "results"];
  const paragraphs = (key: string) =>
    !optional.includes(key) || t.has(`cases.${project.slug}.${key}` as `cases.${typeof project.slug}.title`)
      ? text(key).split("\n\n").map((body) => <p key={body}>{body}</p>)
      : null;
  return { locale, project, t, text, paragraphs };
}

export async function generateMetadata(props: Props) {
  const { locale, project, text } = await load(props);
  return buildMetadata({
    locale,
    title: `${text("title")} — ${site.name}`,
    description: text("summary"),
    href: (target) => projectHref(target, project.slug),
    image: project.slug,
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
  const { locale, project, t, text, paragraphs } = await load(props);
  const related = projects.filter(({ slug }) => slug !== project.slug);
  const viewerLabels = {
    close: t("case.viewer.close"),
    zoomIn: t("case.viewer.zoomIn"),
    zoomOut: t("case.viewer.zoomOut"),
  };
  const meta = [
    ["group", project.group],
    ["classification", project.classification],
    ["status", project.statusLabel ?? project.status],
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
        <h1 className="mt-5 max-w-[920px] text-display font-bold">{text("title")}</h1>
        <p className="mt-5 max-w-[760px] text-lead text-secondary">{text("summary")}</p>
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
          {paragraphs("problem")}
        </Block>
        <Block title={t("case.approach")}>
          {paragraphs("approach")}
        </Block>
        <Block title={t("case.solution")}>
          <p>{text("solution")}</p>
          <dl className="grid gap-x-(--gutter) sm:grid-cols-2">
            {project.features.map((key) => (
              <div key={key} className="border-t border-border py-4">
                <dt className="font-semibold text-primary">{text(`features.${key}.title`)}</dt>
                <dd className="mt-1">{text(`features.${key}.body`)}</dd>
              </div>
            ))}
          </dl>
          {paragraphs("solutionMore")}
        </Block>

        <section className="mx-auto max-w-[960px] pb-9 md:pb-12">
          <h2 className="mx-auto max-w-[760px] text-h2 font-semibold">
            {t(project.illustrations ? "case.illustrations" : "case.gallery")}
          </h2>
          <div
            className={`mt-6 grid items-start gap-y-6 ${project.illustrations ? "mx-auto max-w-[760px]" : "grid-cols-2 gap-x-4 sm:grid-cols-4 sm:gap-x-6"}`}
          >
            {project.gallery.map((name, index) => (
              <figure
                key={name}
                className={index === 0 && !project.illustrations ? "col-span-2 sm:row-span-2" : undefined}
              >
                <ZoomableImage
                  src={projectImage(project, name)}
                  alt={text(`images.${name}.alt`)}
                  {...projectImageSize(project, name)}
                  caption={text(`images.${name}.caption`)}
                  labels={viewerLabels}
                />
                <figcaption className="mt-2 text-caption text-secondary">
                  {text(`images.${name}.caption`)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Block title={t("case.current")}>
          {paragraphs("current")}
          {project.limits.length > 0 && (
            <>
              <p>{text("limitsLead")}</p>
              <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
                {project.limits.map((key) => (
                  <li key={key}>{text(`limits.${key}`)}</li>
                ))}
              </ul>
            </>
          )}
          {paragraphs("results")}
        </Block>
        <Block title={t("case.next")}>
          {paragraphs("next")}
        </Block>
      </article>

      {related.length > 0 && (
        <Section title={t("case.related")}>
          <ProjectList locale={locale} projects={related} />
        </Section>
      )}

      <ContactCta locale={locale} />
    </>
  );
}
