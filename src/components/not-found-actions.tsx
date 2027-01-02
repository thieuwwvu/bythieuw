import { getTranslations } from "next-intl/server";
import { pageHref, type Locale } from "@/i18n/routing";
import { ButtonLink } from "./button-link";

/** Lối ra của trang 404. Nút phụ dẫn đến Projects vì đã có dự án công khai (D19). */
export async function NotFoundActions({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <ButtonLink href={pageHref(locale, "home")}>{t("nav.home")}</ButtonLink>
      <ButtonLink href={pageHref(locale, "projects")} variant="secondary">
        {t("cta.viewProjects")}
      </ButtonLink>
    </div>
  );
}
