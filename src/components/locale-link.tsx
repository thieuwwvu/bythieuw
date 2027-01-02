"use client";

import { usePathname } from "next/navigation";
import { posts } from "@/config/posts";
import { projects } from "@/config/projects";
import {
  otherLocale,
  pageFromPathname,
  pageHref,
  postHref,
  projectHref,
  type Locale,
} from "@/i18n/routing";
import { storageKeys, writeStorage } from "@/lib/storage";

const labels: Record<Locale, string> = {
  vi: "VI, Chuyển sang tiếng Việt",
  en: "EN, Switch to English",
};

/** Hiện ngôn ngữ sẽ chuyển đến và giữ nguyên trang đang xem (T8). Trang 404 thì về Home. */
export function LocaleLink({ locale }: { locale: Locale }) {
  const target = otherLocale(locale);
  const pathname = usePathname();
  const project = projects.find(({ slug }) => pathname === projectHref(locale, slug));
  const post = posts.find(({ slug }) => pathname === postHref(locale, slug));
  const href = project
    ? projectHref(target, project.slug)
    : post
      ? postHref(target, post.slug)
      : pageHref(target, pageFromPathname(pathname) ?? "home");
  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={labels[target]}
      onClick={() => writeStorage(storageKeys.locale, target)}
      className="flex size-11 items-center justify-center rounded-control text-small font-semibold text-secondary hover:bg-muted hover:text-primary"
    >
      {target.toUpperCase()}
    </a>
  );
}
