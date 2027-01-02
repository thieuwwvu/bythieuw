import Image from "next/image";
import { projectImage, projectImageSize, type Project } from "@/config/projects";

/** Ảnh bìa: ba màn hình điện thoại hoặc một hình minh họa. Chỉ để trang trí, nội dung nằm ở phần Hình ảnh. */
export function ProjectCover({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className: string;
  priority?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex min-w-0 items-center justify-center gap-[4%] overflow-hidden bg-muted px-[8%] ${className}`}
    >
      {project.cover.map((name) => (
        <Image
          key={name}
          src={projectImage(project, name)}
          alt=""
          {...projectImageSize(project, name)}
          loading={priority ? "eager" : "lazy"}
          className="min-w-0 flex-1 basis-0 rounded-[6px] border border-border sm:rounded-card"
        />
      ))}
    </div>
  );
}
