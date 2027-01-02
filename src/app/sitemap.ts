import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales, pageHref, pageKeys } from "@/i18n/routing";

export const dynamic = "force-static";

/** Để trống cho đến khi công bố V1, vì các trang đang là noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return pageKeys.flatMap((page) =>
    locales.map((locale) => ({
      url: site.url + pageHref(locale, page),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, site.url + pageHref(l, page)])),
      },
    })),
  );
}
