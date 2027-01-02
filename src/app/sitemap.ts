import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { posts } from "@/config/posts";
import { projects } from "@/config/projects";
import { locales, pageHref, pageKeys, postHref, projectHref, type Locale } from "@/i18n/routing";

export const dynamic = "force-static";

const paths: ((locale: Locale) => string)[] = [
  ...pageKeys.map((page) => (locale: Locale) => pageHref(locale, page)),
  ...projects.map(({ slug }) => (locale: Locale) => projectHref(locale, slug)),
  ...posts.map(({ slug }) => (locale: Locale) => postHref(locale, slug)),
];

/** Để trống khi website đang chặn lập chỉ mục. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: site.url + path(locale),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, site.url + path(l)])),
      },
    })),
  );
}
