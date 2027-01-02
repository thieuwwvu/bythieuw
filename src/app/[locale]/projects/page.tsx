import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/config/projects";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">) {
  return pageMetadata((await params).locale as Locale, "projects");
}

/** Mới có một dự án nên chưa có bộ lọc và lưới hai cột. Làm khi có từ hai dự án (DESIGN.md mục 6). */
export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero title={t("projects.title")} lead={t("projects.lead")} />

      <section className="container-page pt-4 pb-(--section)">
        <h2 className="sr-only">{t("projects.list")}</h2>
        {projects.map((project) => (
          <ProjectCard key={project.slug} locale={locale} project={project} />
        ))}
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
