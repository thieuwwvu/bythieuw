/** Wordmark: dấu chấm chỉ là yếu tố đồ họa, không thuộc tên thương hiệu. */
export function Wordmark() {
  return (
    <span className="text-[20px] leading-tight font-bold tracking-[-0.05em] whitespace-nowrap text-primary md:text-[22px]">
      bythieuw
      <span aria-hidden="true" className="text-accent">
        .
      </span>
    </span>
  );
}
