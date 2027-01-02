import { Document } from "@/components/document";
import { defaultLocale, locales } from "@/i18n/routing";
import { baseMetadata, baseViewport } from "@/lib/metadata";
import { storageKeys } from "@/lib/storage";

export const metadata = baseMetadata;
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
