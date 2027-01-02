/**
 * Chỉ chứa dự án đã được Owner duyệt công khai (Approved for Publication).
 * Câu chữ nằm ở `cases` trong src/messages. Ảnh nằm ở public/projects/<slug>/.
 */
type ProjectShape = {
  slug: string;
  group: "Business" | "AI Lab";
  /** Nhóm giải pháp có link đến dự án này trên trang Services. */
  service?: "content" | "management" | "workflow";
  classification: string;
  status: "Testing" | "Live";
  builtWith: string;
  features: readonly string[];
  limits: readonly string[];
  cover: readonly string[];
  /** Ảnh đầu tiên hiện lớn nhất. */
  gallery: readonly string[];
};

const entries = [
  {
    slug: "buffet-xien-anh-beo",
    group: "Business",
    service: "management",
    classification: "AI-built",
    status: "Testing",
    builtWith: "Claude",
    features: ["sales", "stock", "money", "people"],
    limits: ["sync", "rush", "integration"],
    cover: ["menu", "sales", "tasks"],
    gallery: ["report", "sales", "orders", "tasks", "menu"],
  },
  {
    slug: "building-bythieuw",
    group: "AI Lab",
    classification: "AI-built",
    status: "Live",
    builtWith: "ChatGPT, Claude",
    features: ["plan", "design", "build", "review"],
    limits: ["handoff", "devices", "about"],
    cover: ["services", "home", "dark"],
    gallery: ["home", "dark", "services", "contact", "english"],
  },
] as const satisfies readonly ProjectShape[];

export type Project = ProjectShape & { slug: (typeof entries)[number]["slug"] };
export const projects: readonly Project[] = entries;

export const projectImage = (project: Project, name: string) =>
  `/projects/${project.slug}/${name}.webp`;
