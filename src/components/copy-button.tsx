"use client";

import { Copy } from "lucide-react";
import { useState } from "react";
import { buttonClass } from "./button-link";

/**
 * Nút sao chép và dòng phản hồi (D17). Dùng trong khung flex-wrap: dòng phản hồi chiếm trọn hàng dưới.
 * Nút cần JavaScript nên ẩn khi JavaScript tắt.
 */
export function CopyButton({
  value,
  labels,
}: {
  value: string;
  labels: { copy: string; copied: string; failed: string };
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={buttonClass("secondary", "md", "requires-js w-full sm:w-auto")}
      >
        <Copy aria-hidden="true" size={17} />
        {labels.copy}
      </button>
      <p
        role="status"
        className={`min-h-5.5 w-full text-caption ${status === "failed" ? "text-primary" : "text-success"}`}
      >
        {status !== "idle" && labels[status]}
      </p>
    </>
  );
}
