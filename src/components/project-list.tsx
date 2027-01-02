import type { Project } from "@/config/projects";
import type { Locale } from "@/i18n/routing";
import { ProjectCard } from "./project-card";

/** Một dự án: thẻ rộng hết hàng. Từ hai dự án: lưới hai cột từ 640px (DESIGN.md mục 6). */
export function ProjectList({
  locale,
  projects,
}: {
  locale: Locale;
  projects: readonly Project[];
}) {
  const wide = projects.length === 1;
  return (
    <ul className={`grid gap-(--gutter) ${wide ? "" : "sm:grid-cols-2"}`}>
      {projects.map((project) => (
        <li key={project.slug} data-group={project.group} className="min-w-0">
          <ProjectCard locale={locale} project={project} wide={wide} />
        </li>
      ))}
    </ul>
  );
}
