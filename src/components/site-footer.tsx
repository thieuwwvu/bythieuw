import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { pageHref, pageKeys, type Locale } from "@/i18n/routing";
import { LocaleLink } from "./locale-link";
import { ThemeMenu } from "./theme-menu";
import { Wordmark } from "./wordmark";

const linkClass =
  "flex min-h-11 w-fit min-w-11 items-center gap-2 text-small text-secondary hover:text-primary";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const external = [
    { label: "Facebook", href: site.facebook },
    { label: "GitHub", href: site.github },
  ];

  return (
    <footer className="border-t border-border pt-8 pb-6 sm:pt-12">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[2fr_1fr_1fr]">
          <div className="max-md:col-span-2">
            <Link href={pageHref(locale, "home")} className="flex min-h-11 w-fit items-center">
              <Wordmark />
            </Link>
            <p lang="en" className="mt-2 text-small text-secondary">
              {t("brand.tagline")}
              <br />
              {t("brand.slogan")}
            </p>
          </div>
          <nav aria-label={t("footer.explore")}>
            <p className="mb-2 text-small font-semibold">{t("footer.explore")}</p>
            {pageKeys.map((page) => (
              <Link key={page} href={pageHref(locale, page)} className={linkClass}>
                {t(`nav.${page}`)}
              </Link>
            ))}
          </nav>
          <div>
            <p className="mb-2 text-small font-semibold">{t("footer.connect")}</p>
            <Link href={pageHref(locale, "contact")} className={linkClass}>
              Email
            </Link>
            {external.map(({ label, href }) => (
              <a key={label} href={href} className={linkClass}>
                {label}
                <ExternalLink aria-hidden="true" size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <span className="text-caption text-secondary">© {site.name}</span>
          <div className="flex items-center gap-2">
            <LocaleLink locale={locale} />
            <ThemeMenu
              labels={{
                label: t("theme.label"),
                light: t("theme.light"),
                dark: t("theme.dark"),
                system: t("theme.system"),
              }}
              placement="above"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
