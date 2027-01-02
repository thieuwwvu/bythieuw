"use client";

import { usePathname } from "next/navigation";
import { otherLocale, pageFromPathname, pageHref, type Locale } from "@/i18n/routing";
import { storageKeys, writeStorage } from "@/lib/storage";

const labels: Record<Locale, string> = {
  vi: "VI, Chuyển sang tiếng Việt",
  en: "EN, Switch to English",
};

/** Hiện ngôn ngữ sẽ chuyển đến và giữ nguyên trang đang xem (T8). Trang 404 thì về Home. */
export function LocaleLink({ locale }: { locale: Locale }) {
  const target = otherLocale(locale);
  const page = pageFromPathname(usePathname()) ?? "home";
  return (
    <a
      href={pageHref(target, page)}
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
