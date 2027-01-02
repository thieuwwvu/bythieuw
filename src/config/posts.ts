import type { Project } from "./projects";

/**
 * Chỉ chứa bài đã được Owner duyệt công khai. Bài mới nhất đứng đầu.
 * Câu chữ VI/EN nằm ở src/content/journal/<slug>.ts.
 */
type PostShape = {
  slug: string;
  /** Ngày đăng, dạng YYYY-MM-DD. */
  date: string;
  /** Dự án mà bài viết rút kinh nghiệm từ đó. Bài dùng lại ảnh và chú thích của dự án này. */
  project?: Project["slug"];
};

export const posts = [
  { slug: "build-an-app-with-ai", date: "2027-01-02", project: "habit-tracking-app" },
] as const satisfies readonly PostShape[];

export type Post = (typeof posts)[number];
