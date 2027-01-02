import { getTranslations } from "next-intl/server";
import { Document } from "@/components/document";
import { NotFoundActions } from "@/components/not-found-actions";
import { Wordmark } from "@/components/wordmark";
import { locales } from "@/i18n/routing";
import { baseMetadata } from "@/lib/metadata";

export const metadata = { ...baseMetadata, title: "404 — bythieuw", robots: { index: false } };

/** 404 chung, song ngữ, cho địa chỉ không có tiền tố ngôn ngữ. Không có menu và footer (T12). */
export default async function GlobalNotFound() {
  const [vi, en] = await Promise.all(
    locales.map((locale) => getTranslations({ locale, namespace: "notFound" })),
  );
  return (
    <Document lang="vi">
      <header className="border-b border-border">
        <div className="container-page flex min-h-(--header-height) items-center">
          <Wordmark />
        </div>
      </header>
      <main className="container-page grid gap-10 py-12 sm:grid-cols-2 sm:py-20">
        <section lang="vi">
          <h1 className="text-h1 font-bold">{vi("title")}.</h1>
          <p className="mt-4 text-secondary">{vi("body")}</p>
          <NotFoundActions locale="vi" />
        </section>
        <section lang="en">
          <h2 className="text-h1 font-bold">{en("title")}.</h2>
          <p className="mt-4 text-secondary">{en("body")}</p>
          <NotFoundActions locale="en" />
        </section>
      </main>
    </Document>
  );
}
