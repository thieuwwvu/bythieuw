import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { pageHref, pageKeys, type Locale } from "@/i18n/routing";
import { ButtonLink } from "./button-link";
import { DisclosureMenu } from "./disclosure-menu";
import { LocaleLink } from "./locale-link";
import { NavLink } from "./nav-link";
import { ThemeMenu } from "./theme-menu";
import { Wordmark } from "./wordmark";

const desktopPages = ["services", "projects", "journal", "about"] as const;

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const themeLabels = {
    label: t("theme.label"),
    light: t("theme.light"),
    dark: t("theme.dark"),
    system: t("theme.system"),
  };

  return (
    <header className="sticky top-0 z-10 h-(--header-height) border-b border-border bg-background">
      <div className="container-page flex h-full items-center gap-1 md:gap-3 lg:gap-6">
        <Link href={pageHref(locale, "home")} className="mr-auto flex min-h-11 items-center">
          <Wordmark />
        </Link>
        <nav aria-label={t("nav.label")} className="hidden items-center gap-3 md:flex lg:gap-6">
          {desktopPages.map((page) => (
            <NavLink
              key={page}
              locale={locale}
              page={page}
              className="flex min-h-11 min-w-11 items-center justify-center px-1 text-small whitespace-nowrap text-secondary hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
            >
              {t(`nav.${page}`)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center md:gap-1">
          <LocaleLink locale={locale} />
          <ThemeMenu labels={themeLabels} placement="below" />
          <DisclosureMenu
            label={t("nav.menu")}
            icon={<Menu aria-hidden="true" size={20} strokeWidth={1.8} />}
            className="md:hidden"
            popoverClassName="top-13"
          >
            <nav aria-label={t("nav.label")}>
              {pageKeys.map((page) => (
                <NavLink
                  key={page}
                  locale={locale}
                  page={page}
                  className="flex min-h-11 items-center rounded-[6px] px-3 text-small text-secondary hover:bg-muted hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
                >
                  {t(`nav.${page}`)}
                </NavLink>
              ))}
            </nav>
          </DisclosureMenu>
        </div>
        <ButtonLink href={pageHref(locale, "contact")} className="max-md:hidden">
          {t("nav.contact")}
          <ArrowRight aria-hidden="true" size={16} />
        </ButtonLink>
      </div>
    </header>
  );
}
