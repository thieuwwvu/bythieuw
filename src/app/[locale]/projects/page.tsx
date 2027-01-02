import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { ProjectFilter } from "@/components/project-filter";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/config/projects";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">) {
  return pageMetadata((await params).locale as Locale, "projects");
}

const groups = [
  { value: "Business", id: "business" },
  { value: "AI Lab", id: "ai-lab" },
];
/** Bộ lọc chỉ hiện khi cả hai nhóm đều có dự án công khai (D16). */
const filterable = groups.every(({ value }) => projects.some(({ group }) => group === value));

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });
  const list = <ProjectList locale={locale} projects={projects} />;

  return (
    <>
      <PageHero title={t("projects.title")} lead={t("projects.lead")} />

      {/* Cộng với khoảng đệm của ContactCta bằng một nhịp section. */}
      <section className="container-page pt-4 pb-2 lg:pb-8">
        <h2 className="sr-only">{t("projects.list")}</h2>
        {filterable ? (
          <ProjectFilter
            groups={groups}
            labels={{ filter: t("projects.filter"), all: t("projects.all") }}
          >
            {list}
          </ProjectFilter>
        ) : (
          list
        )}
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
