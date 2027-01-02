export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

/** Các trang chính. Đường dẫn dùng chung cho hai ngôn ngữ (D06). */
export const pages = {
  home: "",
  services: "/services",
  projects: "/projects",
  journal: "/journal",
  about: "/about",
  contact: "/contact",
} as const;
export type PageKey = keyof typeof pages;

export const pageKeys = Object.keys(pages) as PageKey[];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const pageHref = (locale: Locale, page: PageKey) => `/${locale}${pages[page]}`;

export const projectHref = (locale: Locale, slug: string) =>
  `${pageHref(locale, "projects")}/${slug}`;

export const postHref = (locale: Locale, slug: string) => `${pageHref(locale, "journal")}/${slug}`;

export const otherLocale = (locale: Locale): Locale => (locale === "vi" ? "en" : "vi");

/** Trang đang xem ứng với pathname, hoặc undefined (ví dụ trang 404). */
export function pageFromPathname(pathname: string): PageKey | undefined {
  const [, locale = "", ...rest] = pathname.replace(/\/+$/, "").split("/");
  if (!isLocale(locale)) return undefined;
  const path = rest.length ? `/${rest.join("/")}` : "";
  return pageKeys.find((key) => pages[key] === path);
}
