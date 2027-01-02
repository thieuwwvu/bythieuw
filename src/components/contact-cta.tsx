import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pageHref, type Locale } from "@/i18n/routing";
import { keepPhrases } from "@/lib/keep-phrases";
import { ButtonLink } from "./button-link";

/** Khối mời liên hệ ở cuối trang. */
export async function ContactCta({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  return (
    <section className="container-page py-14 md:py-20">
      <div className="rounded-visual border border-border bg-surface p-6 md:p-12">
        <h2 className="max-w-[650px] text-h2 font-semibold">{keepPhrases(t("contactCta.title"))}</h2>
        <p className="mt-3.5 text-secondary">{t("contactCta.body")}</p>
        <ButtonLink href={pageHref(locale, "contact")} size="lg" className="mt-6 md:mt-8">
          {t("nav.contact")}
          <ArrowRight aria-hidden="true" size={20} />
        </ButtonLink>
      </div>
    </section>
  );
}
