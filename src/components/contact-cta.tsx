import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./button-link";

/** Khối mời liên hệ ở cuối trang. */
export function ContactCta({
  title,
  body,
  href,
  linkLabel,
}: {
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="rounded-visual border border-border bg-surface p-6 md:p-12">
        <h2 className="max-w-[650px] text-h2 font-semibold">{title}</h2>
        <p className="mt-3.5 text-secondary">{body}</p>
        <ButtonLink href={href} size="lg" className="mt-6 md:mt-8">
          {linkLabel}
          <ArrowRight aria-hidden="true" size={20} />
        </ButtonLink>
      </div>
    </section>
  );
}
