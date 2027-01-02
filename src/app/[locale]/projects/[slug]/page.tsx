import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ContactCta } from "@/components/contact-cta";
import { ImageGallery } from "@/components/image-gallery";
import { ProjectCover } from "@/components/project-cover";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { projectImage, projectImageSize, projects } from "@/config/projects";
import { site } from "@/config/site";
import { pageHref, projectHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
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
  const has = (key: string) => t.has(`cases.${project.slug}.${key}` as `cases.${typeof project.slug}.title`);
  return { locale, project, t, text, has };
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

function Metrics({ keys, text }: { keys: readonly string[]; text: (key: string) => string }) {
  return (
    <figure className="my-2">
      <table className="w-full border-y border-border text-left">
        <thead className="text-caption">
          <tr>
            <th scope="col" className="py-3 pr-4 font-semibold">{text("metrics.label")}</th>
            <th scope="col" className="py-3 text-right font-semibold">{text("metrics.value")}</th>
          </tr>
        </thead>
        <tbody>
          {keys.map((key) => (
            <tr key={key} className="border-t border-border">
              <th scope="row" className="py-3 pr-4 font-normal">{text(`metrics.rows.${key}.label`)}</th>
              <td className="py-3 text-right font-semibold text-primary tabular-nums">
                {text(`metrics.rows.${key}.value`)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-2 text-caption">{text("metrics.caption")}</figcaption>
    </figure>
  );
}

/** Bảng chữ. Dưới 640px mỗi hàng xếp dọc và tự hiện tên cột, nên cần ghi rõ role cho trình đọc màn hình. */
function TextTable({
  name,
  columns,
  rows,
  text,
}: {
  name: string;
  columns: readonly string[];
  rows: readonly string[];
  text: (key: string) => string;
}) {
  const [first, ...rest] = columns;
  return (
    <table role="table" className="my-2 block w-full border-b border-border text-left sm:table">
      <thead role="rowgroup" className="hidden text-caption sm:table-header-group">
        <tr role="row">
          {columns.map((column) => (
            <th key={column} role="columnheader" scope="col" className="border-t border-border py-3 pr-4 font-semibold">
              {text(`tables.${name}.columns.${column}`)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block sm:table-row-group">
        {rows.map((row) => (
          <tr key={row} role="row" className="grid gap-2 border-t border-border py-4 sm:table-row sm:py-0">
            <th role="rowheader" scope="row" className="font-semibold text-primary sm:py-3 sm:pr-4 sm:align-top">
              {text(`tables.${name}.rows.${row}.${first}`)}
            </th>
            {rest.map((column) => (
              <td key={column} role="cell" className="sm:py-3 sm:pr-4 sm:align-top">
                <span className="block text-caption font-semibold sm:hidden">
                  {text(`tables.${name}.columns.${column}`)}
                </span>
                {text(`tables.${name}.rows.${row}.${column}`)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const textLink = "text-accent underline underline-offset-4 hover:text-accent-hover";

export default async function CaseStudyPage(props: Props) {
  const { locale, project, t, text, has } = await load(props);
  const { article } = project;
  const related = projects.filter(({ slug }) => slug !== project.slug);
  const viewerLabels = {
    close: t("case.viewer.close"),
    zoomIn: t("case.viewer.zoomIn"),
    zoomOut: t("case.viewer.zoomOut"),
    previous: t("case.viewer.previous"),
    next: t("case.viewer.next"),
  };
  const images = project.gallery.map((name) => ({
    src: projectImage(project, name),
    alt: text(`images.${name}.alt`),
    caption: text(`images.${name}.caption`),
    ...projectImageSize(project, name),
  }));
  /** Tách đoạn theo dòng trống. Chỉ các khóa trong optional được phép thiếu. Đoạn [tên] là ảnh hoặc bảng. */
  const optional = ["intro", "solutionMore", "results"];
  const paragraphs = (key: string) =>
    optional.includes(key) && !has(key)
      ? null
      : text(key).split("\n\n").map((body) => {
          const name = article && /^\[(\w+)\]$/.exec(body)?.[1];
          if (!name) return <p key={body}>{body}</p>;
          if (name === "metrics" && article.metrics)
            return <Metrics key={body} keys={article.metrics} text={text} />;
          const table = article.tables?.[name];
          if (table) return <TextTable key={body} name={name} {...table} text={text} />;
          return (
            <ImageGallery
              key={body}
              images={images}
              only={projectImage(project, name)}
              labels={viewerLabels}
              // Ảnh nhỏ giữ gần cỡ thật để không bị mờ.
              className={projectImageSize(project, name).width <= 720 ? "mx-auto my-2 w-full max-w-[420px]" : "my-2"}
            />
          );
        });
  const meta = [
    ["group", project.group],
    ["classification", project.classification],
    ["status", has("status") ? text("status") : (project.statusLabel ?? project.status)],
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
        <h1 className="mt-5 max-w-[920px] text-display font-bold">{keepPhrases(text("title"))}</h1>
        <p className="mt-5 max-w-[760px] text-lead text-secondary">{text("summary")}</p>
        <dl className="mt-7.5 grid grid-cols-2 gap-4.5 border-y border-border py-5 md:grid-cols-4">
          {meta.map(([key, value]) => (
            <div key={key} className="min-w-0">
              <dt className="text-caption text-secondary">{t(`case.${key}`)}</dt>
              <dd lang={key === "status" && has("status") ? locale : "en"} className="mt-2 font-semibold">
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
        {article && has("intro") && (
          <div className="mx-auto grid max-w-[760px] gap-4 pb-9 text-secondary md:pb-12">{paragraphs("intro")}</div>
        )}
        <Block title={t("case.problem")}>
          {paragraphs("problem")}
        </Block>
        <Block title={t("case.approach")}>
          {paragraphs("approach")}
        </Block>
        {article ? (
          <Block title={text("solutionTitle")}>
            {article.stages.map((key) => (
              <section key={key} className="grid gap-4 pt-4">
                <h3 className="text-h3 font-semibold text-primary">{keepPhrases(text(`stages.${key}.title`))}</h3>
                {paragraphs(`stages.${key}.body`)}
              </section>
            ))}
          </Block>
        ) : (
          <>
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
              <ImageGallery
                images={images}
                labels={viewerLabels}
                className={`mt-6 grid items-start gap-y-6 ${project.illustrations ? "mx-auto max-w-[760px]" : "grid-cols-2 gap-x-4 sm:grid-cols-4 sm:gap-x-6"}`}
                firstClassName={project.illustrations ? undefined : "col-span-2 sm:row-span-2"}
              />
            </section>
          </>
        )}

        {article?.testing && <Block title={text("testing.title")}>{paragraphs("testing.body")}</Block>}

        <Block title={article ? text("currentTitle") : t("case.current")}>
          {paragraphs("current")}
          {project.limits.length > 0 && (
            <>
              {!article && <p>{text("limitsLead")}</p>}
              <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
                {project.limits.map((key) => (
                  <li key={key}>{text(`limits.${key}`)}</li>
                ))}
              </ul>
            </>
          )}
          {paragraphs("results")}
        </Block>
        {article?.lessons && (
          <Block title={text("lessons.title")}>
            <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
              {article.lessons.map((key) => (
                <li key={key}>
                  <strong className="font-semibold text-primary">{text(`lessons.items.${key}.title`)}</strong>{" "}
                  {text(`lessons.items.${key}.body`)}
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block title={t("case.next")}>
          {paragraphs("next")}
          {article?.link && (
            <p>
              <a href={article.link} className={`inline-flex min-h-11 items-center ${textLink}`}>{text("link")}</a>
            </p>
          )}
        </Block>
        {article?.references && (
          <Block title={text("referencesTitle")}>
            <p>{text("referencesNote")}</p>
            <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
              {Object.entries(article.references).map(([key, href]) => (
                <li key={key}>
                  <a href={href} className={textLink}>{text(`references.${key}.label`)}</a>.
                </li>
              ))}
            </ul>
          </Block>
        )}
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
