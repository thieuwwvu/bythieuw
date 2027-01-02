import { keepPhrases } from "@/lib/keep-phrases";

/** Một bước có đánh số trong quy trình. */
export function StepItem({ index, title, body }: { index: number; title: string; body: string }) {
  return (
    <article className="border-t border-border pt-5">
      <p aria-hidden="true" className="font-mono text-caption font-medium text-accent">
        0{index + 1}
      </p>
      <h3 className="mt-4 text-h3 font-semibold">{keepPhrases(title)}</h3>
      <p className="mt-2.5 text-secondary">{body}</p>
    </article>
  );
}
