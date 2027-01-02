import { keepPhrases } from "@/lib/keep-phrases";

/** Phần mở đầu của các trang con: tiêu đề h1 và câu dẫn. */
export function PageHero({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="container-page pt-14 pb-7.5 md:pt-22.5 md:pb-11.5">
      <h1 className="max-w-[900px] text-display font-bold">{keepPhrases(title)}</h1>
      <p className="mt-4.5 max-w-[680px] text-lead text-secondary md:mt-6">{lead}</p>
    </section>
  );
}
