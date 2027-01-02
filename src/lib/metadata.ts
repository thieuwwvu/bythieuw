import type { Metadata, Viewport } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { defaultLocale, locales, pageHref, type Locale, type PageKey } from "@/i18n/routing";

const robots = { index: site.indexable, follow: site.indexable };

export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  robots,
  verification: { google: [...site.googleVerification] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand/icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
};

export const baseViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#101112" },
  ],
};

export async function pageMetadata(locale: Locale, page: PageKey): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title =
    page === "home"
      ? `${site.name} — ${t("brand.tagline")}`
      : `${t(`nav.${page}`)} — ${site.name}`;
  // Câu dẫn của trang, đã được duyệt cùng câu chữ trên trang.
  const description = t(`${page}.lead`);
  return buildMetadata({ locale, title, description, href: (target) => pageHref(target, page) });
}

/** Metadata chung của trang nội dung. href cho biết địa chỉ của trang ở từng ngôn ngữ. */
export function buildMetadata({
  locale,
  title,
  description,
  href,
}: {
  locale: Locale;
  title: string;
  description: string;
  href: (locale: Locale) => string;
}): Metadata {
  const url = href(locale);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, href(l)])),
        "x-default": href(defaultLocale),
      },
    },
    openGraph: { title, description, url, siteName: site.name, locale: locale === "vi" ? "vi_VN" : "en_US", type: "website" },
  };
}
