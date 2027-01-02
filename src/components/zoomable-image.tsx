"use client";

import { X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Labels = { close: string; zoomIn: string; zoomOut: string };
type ImageProps = { src: string; alt: string; width: number; height: number };

const controlClass =
  "inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-small font-semibold text-primary hover:bg-muted";

/**
 * Ảnh bấm vào thì mở trình xem toàn màn hình. Khi JavaScript tắt, đây là link đến chính file ảnh.
 * Trình xem dùng lại file của ảnh nhỏ nên không tải thêm gì.
 */
export function ZoomableImage({
  caption,
  labels,
  ...image
}: ImageProps & { caption: string; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  function onClick(event: MouseEvent) {
    // Giữ cách mở tab mới quen thuộc của trình duyệt.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(true);
  }

  function onClose() {
    setOpen(false);
    // Safari không focus link khi bấm, nên phải tự trả focus. Không làm trang cuộn đi chỗ khác.
    link.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <a
        ref={link}
        href={image.src}
        aria-haspopup="dialog"
        onClick={onClick}
        className="relative block cursor-zoom-in rounded-card"
      >
        <Image {...image} alt={image.alt} className="h-auto w-full rounded-card border border-border" />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-control border border-border bg-surface text-primary"
        >
          <ZoomIn size={16} />
        </span>
      </a>
      {open && <Viewer {...image} caption={caption} labels={labels} onClose={onClose} />}
    </>
  );
}

/** <dialog> mở bằng showModal nên trình duyệt tự giữ focus bên trong và đóng khi nhấn Escape. */
function Viewer({
  caption,
  labels,
  onClose,
  src,
  alt,
  width,
  height,
}: ImageProps & { caption: string; labels: Labels; onClose: () => void }) {
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const captionId = useId();

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  /** Phóng to quanh điểm vừa bấm, tính theo tỷ lệ 0 đến 1 trên ảnh. */
  function toggleZoom(x = 0.5, y = 0.5) {
    flushSync(() => setZoomed(!zoomed));
    const area = scroller.current;
    if (!area || zoomed) return;
    area.scrollTo(
      x * area.scrollWidth - area.clientWidth / 2,
      y * area.scrollHeight - area.clientHeight / 2,
    );
  }

  function onImageClick(event: MouseEvent) {
    const box = event.currentTarget.getBoundingClientRect();
    toggleZoom((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={captionId}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none grid-rows-[auto_minmax(0,1fr)_auto] bg-background text-primary open:grid"
    >
      <div className="flex items-center justify-between border-b border-border px-2 py-1">
        <button type="button" onClick={() => toggleZoom()} className={controlClass}>
          {zoomed ? <ZoomOut aria-hidden="true" size={20} /> : <ZoomIn aria-hidden="true" size={20} />}
          {zoomed ? labels.zoomOut : labels.zoomIn}
        </button>
        <button type="button" onClick={() => dialog.current?.close()} className={controlClass}>
          <X aria-hidden="true" size={20} />
          {labels.close}
        </button>
      </div>
      {/* Khi phóng to, khung này nhận focus để cuộn được bằng phím mũi tên. */}
      <div
        ref={scroller}
        {...(zoomed && { tabIndex: 0, role: "region", "aria-labelledby": captionId })}
        className="flex min-w-0 overflow-auto overscroll-contain focus-visible:-outline-offset-2"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          onClick={onImageClick}
          style={zoomed ? { width: `min(${width}px, 250vw)` } : undefined}
          className={`m-auto shrink-0 ${zoomed ? "h-auto max-w-none cursor-zoom-out" : "h-auto max-h-full w-auto max-w-full cursor-zoom-in"}`}
        />
      </div>
      <p id={captionId} className="border-t border-border px-4 py-3 text-center text-caption text-secondary">
        {caption}
      </p>
    </dialog>
  );
}
