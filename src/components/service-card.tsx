import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

export function ServiceCard({
  Icon,
  title,
  body,
  href,
  linkLabel,
}: {
  Icon: LucideIcon;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <article className="flex flex-col gap-3.5 rounded-card border border-border bg-surface p-6 md:p-5 lg:p-6">
      <span className="grid size-10 place-items-center rounded-control bg-muted text-accent">
        <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
      </span>
      <h3 className="text-h3 font-semibold">{title}</h3>
      <p className="flex-1 text-secondary">{body}</p>
      <Link
        href={href}
        aria-label={`${linkLabel}: ${title}`}
        className="inline-flex min-h-11 w-fit items-center gap-2 text-small font-semibold text-accent hover:text-accent-hover"
      >
        {linkLabel}
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}
