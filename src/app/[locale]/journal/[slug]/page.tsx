import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact-cta";
import { CopyButton } from "@/components/copy-button";
import { ImageGallery } from "@/components/image-gallery";
import { PostDate } from "@/components/post-date";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { posts } from "@/config/posts";
import { projectImage, projectImageSize, projects } from "@/config/projects";
import { site } from "@/config/site";
import { postContent, type PostBlock } from "@/content/journal";
import { pageHref, postHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
import { buildMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/journal/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

async function load({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const post = posts.find((item) => item.slug === slug) ?? notFound();
  return { locale, post, content: postContent[post.slug][locale] };
}

export async function generateMetadata(props: Props) {
  const { locale, post, content } = await load(props);
  return buildMetadata({
    locale,
    title: `${content.title} — ${site.name}`,
    description: content.summary,
    href: (target) => postHref(target, post.slug),
    image: post.slug,
  });
}

export default async function PostPage(props: Props) {
  const { locale, post, content } = await load(props);
  const t = await getTranslations({ locale });
  const project = projects.find(({ slug }) => slug === post.project);

  // Ảnh và chú thích dùng lại của dự án liên quan, chỉ lấy những ảnh có trong bài, theo thứ tự xuất hiện.
  const names = [...content.intro, ...content.sections.flatMap(({ blocks }) => blocks)].flatMap((block) =>
    typeof block === "object" && "image" in block ? [block.image] : [],
  );
  const images = project
    ? names.map((name) => {
        const text = (key: "alt" | "caption") =>
          t(`cases.${project.slug}.images.${name}.${key}` as `cases.${typeof project.slug}.title`);
        return {
          src: projectImage(project, name),
          alt: text("alt"),
          caption: text("caption"),
          ...projectImageSize(project, name),
        };
      })
    : [];
  const viewerLabels = {
    close: t("case.viewer.close"),
    zoomIn: t("case.viewer.zoomIn"),
    zoomOut: t("case.viewer.zoomOut"),
    previous: t("case.viewer.previous"),
    next: t("case.viewer.next"),
  };

  const render = (block: PostBlock, index: number) => {
    if (typeof block === "string") return <p key={index}>{block}</p>;
    if ("quote" in block)
      return (
        <blockquote key={index} lang={block.lang} className="border-l-2 border-accent pl-5 text-primary">
          {block.quote}
        </blockquote>
      );
    if ("prompt" in block)
      return (
        <figure key={index} className="my-2 rounded-card border border-border bg-surface p-5 pb-3 md:p-6 md:pb-3">
          <figcaption className="text-caption font-semibold">{t("journal.prompt")}</figcaption>
          <p className="mt-2 text-primary">{block.prompt}</p>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
            <CopyButton
              value={block.prompt}
              labels={{
                copy: t("journal.copy"),
                copied: t("contact.copied"),
                failed: t("journal.copyFailed"),
              }}
            />
          </div>
        </figure>
      );
    if ("list" in block)
      return (
        <ul key={index} className="grid list-disc gap-2 pl-5 marker:text-accent">
          {block.list.map(({ title, body }) => (
            <li key={title}>
              <strong className="font-semibold text-primary">{title}</strong> {body}
            </li>
          ))}
        </ul>
      );
    const image = images[names.indexOf(block.image)];
    return (
      image && (
        <ImageGallery
          key={index}
          images={images}
          only={image.src}
          labels={viewerLabels}
          // Ảnh nhỏ giữ gần cỡ thật để không bị mờ, giống case study.
          className={image.width <= 720 ? "mx-auto my-2 w-full max-w-[420px]" : "my-2"}
        />
      )
    );
  };

  return (
    <>
      <article className="container-page border-b border-border pt-6.5 pb-7 md:pt-12 md:pb-16">
        <div className="mx-auto max-w-[760px]">
          <Link
            href={pageHref(locale, "journal")}
            className="inline-flex min-h-11 items-center gap-2 text-small text-secondary hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            {t("journal.back")}
          </Link>
          <h1 className="mt-5 text-h1 font-bold">{keepPhrases(content.title)}</h1>
          <p className="mt-5 text-lead text-secondary">{content.summary}</p>
          <p className="mt-6 border-b border-border pb-6 text-small text-secondary">
            <PostDate locale={locale} date={post.date} />
          </p>
          <div className="grid gap-4 pt-8 text-secondary">{content.intro.map(render)}</div>
          {content.sections.map(({ title, blocks }) => (
            <section key={title} className="pt-9 md:pt-12">
              <h2 className="text-h2 font-semibold">{keepPhrases(title)}</h2>
              <div className="mt-4 grid gap-4 text-secondary">{blocks.map(render)}</div>
            </section>
          ))}
        </div>
      </article>

      {project && (
        <Section title={t("journal.related")}>
          <ProjectList locale={locale} projects={[project]} />
        </Section>
      )}

      <ContactCta locale={locale} />
    </>
  );
}
