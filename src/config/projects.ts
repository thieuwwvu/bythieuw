/**
 * Chỉ chứa dự án đã được Owner duyệt công khai (Approved for Publication).
 * Câu chữ nằm ở `cases` trong src/messages. Ảnh nằm ở public/projects/<slug>/.
 */
export const projects = [
  {
    slug: "buffet-xien-anh-beo",
    group: "Business",
    /** Nhóm giải pháp có link đến dự án này trên trang Services. */
    service: "management",
    classification: "AI-built",
    status: "Testing",
    builtWith: "Claude",
    features: ["sales", "stock", "money", "people"],
    limits: ["sync", "rush", "integration"],
    cover: ["menu", "sales", "tasks"],
    /** Ảnh đầu tiên hiện lớn nhất. */
    gallery: ["report", "sales", "orders", "tasks", "menu"],
  },
] as const;

export type Project = (typeof projects)[number];

export const projectImage = (project: Project, name: Project["gallery"][number]) =>
  `/projects/${project.slug}/${name}.webp`;
