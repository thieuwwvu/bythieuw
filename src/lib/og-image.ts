import type { Locale } from "@/i18n/routing";

export const ogSize = { width: 1200, height: 630 };

/** Địa chỉ ảnh xem trước khi chia sẻ link. name là tên trang hoặc slug dự án. */
export const ogImage = (locale: Locale, name: string) => `/og/${locale}/${name}.png`;
