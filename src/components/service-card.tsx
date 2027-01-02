import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

export function ServiceCard({
  Icon,
  title,
  titleLang,
  body,
  href,
  linkLabel,
}: {
  Icon: LucideIcon;
  title: string;
  /** Ngôn ngữ của title khi khác ngôn ngữ của trang (D18). */
  titleLang?: string;
  body: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <article className="flex flex-col gap-3.5 rounded-card border border-border bg-surface p-6 md:p-5 lg:p-6">
      <span className="grid size-10 place-items-center rounded-control bg-muted text-accent">
        <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
      </span>
      <h3 lang={titleLang} className="text-h3 font-semibold">{title}</h3>
      <p className="flex-1 text-secondary">{body}</p>
      <Link
        href={href}
        className="inline-flex min-h-11 w-fit items-center gap-2 text-small font-semibold text-accent hover:text-accent-hover"
      >
        <span>
          {linkLabel}
          <span className="sr-only">
            : <span lang={titleLang}>{title}</span>
          </span>
        </span>
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}
