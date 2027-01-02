import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/config/projects";
import { projectHref, type Locale } from "@/i18n/routing";
import { ProjectCover } from "./project-cover";

const statusColor = { Testing: "text-warning", Live: "text-success" };

/** Cả thẻ bấm được qua link tiêu đề. wide: thẻ nằm ngang từ 1024px, dùng khi danh sách chỉ có một dự án. */
export async function ProjectCard({
  locale,
  project,
  wide,
}: {
  locale: Locale;
  project: Project;
  wide: boolean;
}) {
  const t = await getTranslations({ locale });
  return (
    <article className={`relative grid h-full rounded-card border border-border bg-surface transition-[border-color,transform] duration-180 ease-standard focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent hover:-translate-y-0.5 hover:border-interactive ${wide ? "lg:grid-cols-2" : "grid-rows-[auto_1fr]"}`}>
      <ProjectCover
        project={project}
        className={`aspect-16/10 rounded-t-[11px] ${wide ? "lg:rounded-l-[11px] lg:rounded-tr-none" : ""}`}
      />
      <div className={`grid min-w-0 gap-3 p-6 ${wide ? "content-center lg:p-10" : "content-start lg:p-8"}`}>
        <p lang="en" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-secondary">
          <span>{project.group}</span>
          <span>{project.classification}</span>
          <span className={`inline-flex items-center gap-2 font-semibold ${statusColor[project.status]}`}>
            <span aria-hidden="true" className="size-2 rounded-full bg-current" />
            {project.statusLabel ?? project.status}
          </span>
        </p>
        <h3 className="text-h3 font-semibold">
          <Link
            href={projectHref(locale, project.slug)}
            className="outline-none after:absolute after:inset-0 after:rounded-card"
          >
            {t(`cases.${project.slug}.title`)}
          </Link>
        </h3>
        <p className="text-secondary">{t(`cases.${project.slug}.summary`)}</p>
        <p
          aria-hidden="true"
          className="mt-1 inline-flex items-center gap-2 text-small font-semibold text-accent"
        >
          {t("cta.viewDetails")}
          <ArrowRight size={16} />
        </p>
      </div>
    </article>
  );
}
