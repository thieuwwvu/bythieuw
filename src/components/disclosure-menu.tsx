"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Menu dựa trên <details>, nên vẫn mở được khi JavaScript tắt (R9).
 * JavaScript bổ sung: đóng khi bấm ra ngoài, khi chọn một mục, khi nhấn Escape
 * (trả focus về nút) và khi focus rời khỏi menu (T7, N2).
 */
export function DisclosureMenu({
  label,
  icon,
  className = "",
  popoverClassName = "",
  children,
}: {
  label: string;
  icon: ReactNode;
  className?: string;
  popoverClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const close = () => {
      menu.open = false;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!menu.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      close();
      menu.querySelector("summary")?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !menu.contains(next)) close();
    };
    const onClick = (event: MouseEvent) => {
      const item = (event.target as Element).closest("a, button");
      if (!item) return;
      close();
      if (item.tagName === "BUTTON") menu.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    menu.addEventListener("focusout", onFocusOut);
    menu.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      menu.removeEventListener("focusout", onFocusOut);
      menu.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={ref} className={`relative ${className}`}>
      <summary
        aria-label={label}
        className="flex size-11 items-center justify-center rounded-control text-secondary hover:bg-muted hover:text-primary"
      >
        {icon}
      </summary>
      <div
        className={`absolute right-0 z-20 min-w-[182px] rounded-card border border-border bg-surface p-1.5 shadow-[0_10px_28px_#00000014] ${popoverClassName}`}
      >
        {children}
      </div>
    </details>
  );
}
