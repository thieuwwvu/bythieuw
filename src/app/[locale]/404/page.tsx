import { getTranslations } from "next-intl/server";
import { NotFoundActions } from "@/components/not-found-actions";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

/**
 * Build thành /vi/404.html và /en/404.html. Cloudflare tự dùng file này, kèm HTTP 404,
 * cho mọi địa chỉ không tồn tại nằm dưới /vi hoặc /en.
 */
export async function generateMetadata({ params }: PageProps<"/[locale]/404">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "notFound" });
  return { title: `${t("title")} — ${site.name}`, robots: { index: false } };
}

export default async function LocaleNotFoundPage({ params }: PageProps<"/[locale]/404">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "notFound" });
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-12 sm:py-16">
      <p aria-hidden="true" className="mb-6 font-mono text-display font-medium text-accent">
        404
      </p>
      <h1 className="max-w-[760px] text-display font-bold">{t("title")}.</h1>
      <p className="mt-5 max-w-[620px] text-lead text-secondary">{t("body")}</p>
      <NotFoundActions locale={locale} />
    </section>
  );
}
