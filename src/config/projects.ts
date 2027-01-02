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
  /** Chữ hiện thay cho status khi cần nói rõ hơn. */
  statusLabel?: string;
  builtWith: string;
  features: readonly string[];
  limits: readonly string[];
  cover: readonly string[];
  /** Ảnh đầu tiên hiện lớn nhất. */
  gallery: readonly string[];
  /**
   * Hình khổ ngang, không phải ảnh chụp màn hình điện thoại 720x1332. Kích thước từng hình.
   * Phần hình ảnh dùng tiêu đề riêng và xếp một cột để đọc được chữ trong hình.
   */
  illustrations?: Readonly<Record<string, readonly [width: number, height: number]>>;
  /**
   * Bài viết dài: phần Giải pháp chia theo giai đoạn. Trong câu chữ, đoạn chỉ có [tên] là chỗ đặt
   * ảnh hoặc bảng cùng tên, [metrics] là chỗ đặt bảng số liệu. Không có khối Hình ảnh riêng.
   * Phần nào không khai báo thì không hiện.
   */
  article?: {
    stages: readonly string[];
    metrics?: readonly string[];
    /** Bảng chữ nhiều cột. Trên điện thoại mỗi hàng xếp dọc. */
    tables?: Readonly<Record<string, { columns: readonly string[]; rows: readonly string[] }>>;
    /** Khối Kiểm thử, đặt sau Giải pháp. */
    testing?: boolean;
    /** Khối bài học, đặt sau Hiện trạng. */
    lessons?: readonly string[];
    link?: string;
    references?: Readonly<Record<string, string>>;
  };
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
    slug: "ai-content-automation",
    group: "Business",
    service: "content",
    classification: "AI-enabled Workflow",
    status: "Testing",
    builtWith: "Claude, three.js, Chrome, VieNeu-TTS, sherpa-onnx/Whisper, FFmpeg",
    features: [],
    limits: ["sound", "schedule", "license", "speech"],
    cover: ["styles"],
    gallery: ["shorts", "styles", "identity", "script", "voice", "scenes", "render", "label", "channel"],
    illustrations: {
      shorts: [1080, 604],
      styles: [1740, 820],
      identity: [1400, 1392],
      script: [1232, 355],
      voice: [1336, 594],
      scenes: [1926, 1452],
      render: [868, 565],
      label: [1110, 685],
      channel: [1090, 680],
    },
    article: {
      stages: ["plan", "style", "script", "voice", "scenes", "publish", "measure"],
      metrics: ["views", "stayed", "watched", "likes", "shares", "subscribers"],
      link: "https://www.youtube.com/@hoaralavayabc",
      references: {
        youtube: "https://support.google.com/youtube/answer/14328491",
        tiktok: "https://newsroom.tiktok.com/new-labels-for-disclosing-ai-generated-content-ca?lang=en-CA",
        shop: "https://seller-vn.tiktok.com/university/essay?knowledge_id=2888663881271057",
        voice: "https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo",
      },
    },
  },
  {
    slug: "building-bythieuw",
    group: "AI Lab",
    classification: "AI-built",
    status: "Live",
    builtWith: "ChatGPT, Claude",
    features: ["plan", "design", "build", "review"],
    limits: ["handoff", "devices"],
    cover: ["services", "home", "dark"],
    gallery: ["home", "dark", "services", "contact", "english"],
  },
  {
    slug: "iphone-vocabulary-widget",
    group: "AI Lab",
    classification: "AI-built",
    status: "Live",
    statusLabel: "Live (Personal Use)",
    builtWith: "Claude",
    features: ["v1", "v2", "v3", "v4"],
    limits: [],
    cover: ["sizes"],
    gallery: ["sizes", "parts", "versions", "backgrounds"],
    illustrations: {
      sizes: [1600, 776],
      parts: [1600, 979],
      versions: [1600, 915],
      backgrounds: [1600, 544],
    },
  },
  {
    slug: "habit-tracking-app",
    group: "AI Lab",
    classification: "AI-built",
    status: "Testing",
    builtWith: "Claude",
    features: [],
    limits: [],
    cover: ["themes"],
    gallery: ["versions", "journal", "progress", "themes", "notification"],
    illustrations: {
      versions: [1338, 1378],
      journal: [1338, 1378],
      progress: [1338, 1378],
      themes: [1600, 1114],
      notification: [720, 760],
    },
    article: {
      stages: ["interface", "checklist", "journal", "progress", "personal", "phone"],
      tables: {
        evidence: { columns: ["source", "done", "shows"], rows: ["ai", "emulator", "phone"] },
        bugs: { columns: ["issue", "fix"], rows: ["marks", "verdict", "photo", "praise"] },
      },
      testing: true,
      lessons: ["purpose", "feeling", "praise", "retest", "limits"],
    },
  },
] as const satisfies readonly ProjectShape[];

export type Project = ProjectShape & { slug: (typeof entries)[number]["slug"] };
export const projects: readonly Project[] = entries;

/** Home: hai dự án đầu ở Dự án nổi bật, dự án AI Lab còn lại ở khối AI Lab để không lặp (T11). */
export const featuredProjects = projects.slice(0, 2);
export const labPreviewProjects = projects.slice(2).filter(({ group }) => group === "AI Lab");

export const projectImageSize = (project: Project, name: string) => {
  const [width, height] = project.illustrations?.[name] ?? [720, 1332];
  return { width, height };
};

export const projectImage = (project: Project, name: string) =>
  `/projects/${project.slug}/${name}.webp`;
