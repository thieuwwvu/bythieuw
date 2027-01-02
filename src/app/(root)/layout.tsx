import { Document } from "@/components/document";
import { defaultLocale, locales, pageHref } from "@/i18n/routing";
import { baseMetadata, baseViewport, pageMetadata } from "@/lib/metadata";
import { storageKeys } from "@/lib/storage";

/**
 * Trang này chỉ chuyển hướng, nên báo công cụ tìm kiếm dùng trang chủ tiếng Việt.
 * Ứng dụng đọc link để hiện thẻ xem trước không chạy script, nên cần tiêu đề và ảnh của trang chủ ngay ở đây.
 */
export async function generateMetadata() {
  const { title, description, openGraph, twitter } = await pageMetadata(defaultLocale, "home");
  return { ...baseMetadata, title, description, openGraph, twitter, alternates: { canonical: pageHref(defaultLocale, "home") } };
}
export const viewport = baseViewport;

// Đến ngôn ngữ đã chọn, mặc định là tiếng Việt. Không đoán theo trình duyệt (P04).
const redirectScript = `(function(){var l=null;try{l=localStorage.getItem("${storageKeys.locale}")}catch(e){}location.replace("/"+(${JSON.stringify(locales)}.indexOf(l)<0?"${defaultLocale}":l))})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <Document lang={defaultLocale} headScript={redirectScript}>
      {children}
    </Document>
  );
}
