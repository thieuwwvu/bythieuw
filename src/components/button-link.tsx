import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border font-semibold transition-[background-color,transform] duration-180 ease-standard active:translate-y-px";
const variants = {
  primary: "border-transparent bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary: "border-interactive text-primary hover:bg-muted",
};
const sizes = {
  md: "min-h-11 px-5 text-small",
  lg: "min-h-13 px-4 text-body sm:px-6",
};

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

/** Kiểu dáng nút, dùng chung cho link và <button>. */
export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
