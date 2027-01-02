import type { Locale } from "@/i18n/routing";

/** Ngày đăng bài. Ngày không có giờ nên luôn đọc theo UTC, tránh lệch một ngày. */
export function PostDate({ locale, date }: { locale: Locale; date: string }) {
  const text = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
  return <time dateTime={date}>{text}</time>;
}
