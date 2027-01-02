import type { ReactNode } from "react";
import { keepPhrases } from "@/lib/keep-phrases";

/** Một khối nội dung của trang: tiêu đề h2, câu dẫn nếu có, rồi đến nội dung. */
export function Section({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-border py-(--section)">
      <div className="container-page">
        <h2 className="text-h2 font-semibold">{keepPhrases(title)}</h2>
        {lead && <p className="mt-3 max-w-[680px] text-secondary">{lead}</p>}
        <div className="mt-6 md:mt-8">{children}</div>
      </div>
    </section>
  );
}

/** Lưới cho khối đúng ba mục: 3 cột từ 768px, 1 cột dưới mức đó (N1). */
export function ThreeColumns({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-(--gutter) gap-y-8 md:grid-cols-3">{children}</div>;
}
