"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { pageFromPathname, pageHref, type Locale, type PageKey } from "@/i18n/routing";

/** Link đến một trang chính, tự đánh dấu khi đang ở trang đó. */
export function NavLink({
  locale,
  page,
  className,
  children,
}: {
  locale: Locale;
  page: PageKey;
  className: string;
  children: ReactNode;
}) {
  const active = pageFromPathname(usePathname()) === page;
  return (
    <Link
      href={pageHref(locale, page)}
      aria-current={active ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}
