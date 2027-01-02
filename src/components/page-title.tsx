/** Tiêu đề tạm của trang khung. Mỗi trang được thay bằng nội dung thật sau khi Owner duyệt câu chữ. */
export function PageTitle({ children }: { children: string }) {
  return (
    <section className="container-page min-h-[50vh] py-(--section)">
      <h1 className="max-w-[900px] text-display font-bold">{children}</h1>
    </section>
  );
}
