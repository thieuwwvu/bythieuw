import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { storageKeys } from "@/lib/storage";
import "@/styles/globals.css";

// Chạy trước khi trang được vẽ, để không nháy màu khi người dùng đã chọn giao diện.
const themeScript = `(function(d){d.dataset.js="";try{var t=localStorage.getItem("${storageKeys.theme}");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}})(document.documentElement)`;

const preloadedFonts = ["latin-400", "latin-700", "vietnamese-400", "vietnamese-700"];

/** Khung HTML dùng chung cho mọi root layout và trang 404 chung. */
export function Document({
  lang,
  headScript = "",
  children,
}: {
  lang: Locale;
  headScript?: string;
  children: ReactNode;
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      {/* App Router dùng <head> trực tiếp; quy tắc này chỉ dành cho Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + ";" + headScript }} />
        {preloadedFonts.map((name) => (
          <link
            key={name}
            rel="preload"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
            href={`/fonts/be-vietnam-pro-${name}-normal.woff2`}
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
