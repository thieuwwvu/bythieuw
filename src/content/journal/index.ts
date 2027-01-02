import type { Post } from "@/config/posts";
import type { Locale } from "@/i18n/routing";
import { buildAnAppWithAi } from "./build-an-app-with-ai";

export type PostBlock =
  | string
  /** Câu Owner đã nhắn cho AI, giữ nguyên văn. lang: ngôn ngữ của câu. */
  | { quote: string; lang: Locale }
  /** Câu lệnh mẫu có nút sao chép. */
  | { prompt: string }
  /** Tên ảnh trong gallery của dự án liên quan. */
  | { image: string }
  | { list: readonly { title: string; body: string }[] };

export type PostContent = {
  title: string;
  summary: string;
  intro: readonly PostBlock[];
  sections: readonly { title: string; blocks: readonly PostBlock[] }[];
};

/** Thiếu bài hoặc thiếu một ngôn ngữ thì TypeScript báo lỗi. */
export const postContent: Record<Post["slug"], Record<Locale, PostContent>> = {
  "build-an-app-with-ai": buildAnAppWithAi,
};
