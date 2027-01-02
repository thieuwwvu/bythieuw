"use client";

import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { flushSync } from "react-dom";

type Labels = Record<"close" | "zoomIn" | "zoomOut" | "previous" | "next", string>;
type GalleryImage = { src: string; alt: string; width: number; height: number; caption: string };

const controlClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control px-3 text-small font-semibold text-primary hover:bg-muted aria-disabled:cursor-default aria-disabled:opacity-35";

/** Vuốt dọc quá khoảng này (px), hoặc vuốt nhanh hơn tốc độ này (px/ms), thì đóng trình xem. */
const closeDistance = 90;
const closeSpeed = 0.5;

/**
 * Lưới ảnh của case study. Bấm vào ảnh thì mở trình xem toàn màn hình.
 * Khi JavaScript tắt, mỗi ảnh là link đến chính file ảnh.
 */
export function ImageGallery({
  images,
  labels,
  className,
  firstClassName,
  only,
}: {
  images: GalleryImage[];
  labels: Labels;
  className: string;
  firstClassName?: string;
  /** Chỉ hiện ảnh này ngay trong bài viết. Trình xem vẫn vuốt qua được mọi ảnh. */
  only?: string;
}) {
  const [opened, setOpened] = useState<number | null>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const pageTop = useRef(0);

  function onClick(event: MouseEvent<HTMLAnchorElement>, index: number) {
    // Giữ cách mở tab mới quen thuộc của trình duyệt.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    pageTop.current = window.scrollY;
    setOpened(index);
  }

  function onClose() {
    setOpened(null);
    // Safari không focus link khi bấm, nên phải tự trả focus. Không làm trang cuộn đi chỗ khác.
    opener.current?.focus({ preventScroll: true });
    if (window.scrollY !== pageTop.current)
      window.scrollTo({ top: pageTop.current, behavior: "instant" });
  }

  return (
    <div className={className}>
      {images.map(({ caption, ...image }, index) => (only === undefined || image.src === only) && (
        <figure key={image.src} className={index === 0 ? firstClassName : undefined}>
          <a
            href={image.src}
            aria-haspopup="dialog"
            onClick={(event) => onClick(event, index)}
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
          <figcaption className="mt-2 text-caption text-secondary">{caption}</figcaption>
        </figure>
      ))}
      {opened !== null && <Viewer images={images} start={opened} labels={labels} onClose={onClose} />}
    </div>
  );
}

/**
 * <dialog> mở bằng showModal nên trình duyệt tự giữ focus bên trong và đóng khi nhấn Escape.
 * Vuốt ngang là cuộn có điểm dừng của trình duyệt. Vuốt dọc để đóng do JavaScript xử lý.
 */
function Viewer({
  images,
  start,
  labels,
  onClose,
}: {
  images: GalleryImage[];
  start: number;
  labels: Labels;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const [zoomed, setZoomed] = useState(false);
  /** Ảnh đang phóng cao hơn màn hình nên cần cuộn dọc. */
  const [tall, setTall] = useState(false);
  const [pinched, setPinched] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    x: number;
    y: number;
    time: number;
    mode: "undecided" | "closing" | "ignored";
  } | null>(null);
  const shown = useRef(start);
  const settling = useRef(0);
  const touching = useRef(false);
  const captionId = useId();

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    const area = track.current;
    if (!area) return;
    // Chạy ngay khi mở và mỗi khi đổi kích thước, ví dụ xoay ngang điện thoại: giữ đúng ảnh đang xem.
    const observer = new ResizeObserver(() =>
      area.scrollTo({ left: shown.current * area.clientWidth, behavior: "instant" }),
    );
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  // Chụm hai ngón là phóng cả trang. Lúc đó trả mọi thao tác vuốt về cho trình duyệt.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const onResize = () => setPinched(viewport.scale > 1.05);
    onResize();
    viewport.addEventListener("resize", onResize);
    return () => viewport.removeEventListener("resize", onResize);
  }, []);

  function resetZoom() {
    setZoomed(false);
    setTall(false);
  }

  function goTo(target: number) {
    shown.current = target;
    setIndex(target);
    resetZoom();
  }

  /**
   * Chờ nhấc tay và ảnh dừng hẳn mới đổi sang ảnh mới. Đổi giữa chừng làm trình duyệt căn lại
   * vị trí khi tay còn đang kéo, nên một lần vuốt nhảy hai ảnh.
   */
  function settle() {
    window.clearTimeout(settling.current);
    settling.current = window.setTimeout(() => {
      const area = track.current;
      if (!area || touching.current) return;
      const current = Math.round(area.scrollLeft / area.clientWidth);
      if (current !== shown.current && images[current]) goTo(current);
    }, 100);
  }

  function onTouch(event: ReactTouchEvent) {
    touching.current = event.touches.length > 0;
    settle();
  }

  function show(target: number) {
    const area = track.current;
    if (!area || !images[target]) return;
    flushSync(() => goTo(target));
    area.scrollTo({ left: target * area.clientWidth });
  }

  /** Phóng to quanh điểm vừa bấm, tính theo tỷ lệ 0 đến 1 trên ảnh. */
  function toggleZoom(x = 0.5, y = 0.5) {
    if (zoomed) return resetZoom();
    flushSync(() => setZoomed(true));
    const slide = track.current?.children[index];
    if (!slide) return;
    setTall(slide.scrollHeight > slide.clientHeight + 1);
    slide.scrollTo(
      x * slide.scrollWidth - slide.clientWidth / 2,
      y * slide.scrollHeight - slide.clientHeight / 2,
    );
  }

  function onImageClick(event: MouseEvent) {
    const box = event.currentTarget.getBoundingClientRect();
    toggleZoom((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  }

  function onKeyDown(event: KeyboardEvent) {
    // Khi phóng to, phím mũi tên dùng để cuộn ảnh.
    if (zoomed || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") show(index - 1);
    else if (event.key === "ArrowRight") show(index + 1);
    else return;
    event.preventDefault();
  }

  /** Ảnh đi theo ngón tay và mờ dần. offset 0 thì trở về chỗ cũ. */
  function moveTrack(offset: number, animate = false) {
    const area = track.current;
    if (!area) return;
    area.style.transition = animate ? "transform 180ms, opacity 180ms" : "";
    area.style.transform = offset ? `translateY(${offset}px)` : "";
    area.style.opacity = offset ? String(Math.max(0.3, 1 - Math.abs(offset) / 400)) : "";
  }

  /** Ảnh đang phóng mà chưa kéo hết theo hướng vuốt thì vuốt dọc là để xem tiếp, không phải để đóng. */
  function canClose(offset: number) {
    if (pinched) return false;
    const slide = track.current?.children[index];
    if (!zoomed || !slide) return true;
    const below = slide.scrollHeight - slide.clientHeight - slide.scrollTop;
    return offset > 0 ? slide.scrollTop <= 1 : below <= 1;
  }

  function onDragStart(event: TouchEvent) {
    const { clientX: x, clientY: y } = event.touches[0];
    // Ngón thứ hai chạm vào nghĩa là đang chụm để phóng, không phải vuốt.
    if (event.touches.length > 1) return cancelDrag("ignored");
    drag.current = { x, y, time: event.timeStamp, mode: "undecided" };
  }

  function onDragMove(event: TouchEvent) {
    const from = drag.current;
    if (!from || from.mode === "ignored") return;
    const offset = event.touches[0].clientY - from.y;
    if (from.mode === "undecided") {
      const sideways = Math.abs(event.touches[0].clientX - from.x);
      if (!offset && !sideways) return;
      from.mode = Math.abs(offset) > sideways && canClose(offset) ? "closing" : "ignored";
      if (from.mode === "ignored") return;
    }
    // Chặn ngay từ lần di chuyển đầu tiên, nếu không Safari coi đây là cuộn trang và giữ luôn thao tác.
    if (event.cancelable) event.preventDefault();
    moveTrack(offset);
  }

  function cancelDrag(mode?: "ignored") {
    if (drag.current?.mode === "closing") moveTrack(0, true);
    drag.current = mode && drag.current ? { ...drag.current, mode } : null;
  }

  function onDragEnd(event: TouchEvent) {
    const from = drag.current;
    if (event.touches.length > 0) return;
    if (from?.mode !== "closing") return cancelDrag();
    const offset = Math.abs(event.changedTouches[0].clientY - from.y);
    const speed = offset / Math.max(1, event.timeStamp - from.time);
    if (offset > closeDistance || (offset > 30 && speed > closeSpeed)) {
      drag.current = null;
      dialog.current?.close();
    } else cancelDrag();
  }

  // React gắn touchmove ở chế độ passive nên không chặn được cuộn. Phải tự gắn.
  const handlers = useRef({ onDragStart, onDragMove, onDragEnd, cancelDrag });
  useEffect(() => {
    handlers.current = { onDragStart, onDragMove, onDragEnd, cancelDrag };
  });
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const abort = new AbortController();
    const options = { passive: false, signal: abort.signal };
    element.addEventListener("touchstart", (event) => handlers.current.onDragStart(event), options);
    element.addEventListener("touchmove", (event) => handlers.current.onDragMove(event), options);
    element.addEventListener("touchend", (event) => handlers.current.onDragEnd(event), options);
    element.addEventListener("touchcancel", () => handlers.current.cancelDrag(), options);
    return () => abort.abort();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={captionId}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // touch-action không tự truyền xuống khung cuộn bên trong, nên phần tử con phải kế thừa.
      style={{ touchAction: tall || pinched ? "auto" : "pan-x pinch-zoom" }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-background text-primary open:grid [&_*]:[touch-action:inherit]"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-border px-2 py-1">
        <button type="button" onClick={() => toggleZoom()} className={`${controlClass} justify-self-start`}>
          {zoomed ? <ZoomOut aria-hidden="true" size={20} /> : <ZoomIn aria-hidden="true" size={20} />}
          {zoomed ? labels.zoomOut : labels.zoomIn}
        </button>
        <span className="text-caption text-secondary tabular-nums">
          {index + 1}/{images.length}
        </span>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className={`${controlClass} justify-self-end`}
        >
          <X aria-hidden="true" size={20} />
          {labels.close}
        </button>
      </div>
      <div
        ref={track}
        onScroll={settle}
        onTouchStart={onTouch}
        onTouchEnd={onTouch}
        onTouchCancel={onTouch}
        className={`flex min-w-0 snap-x snap-mandatory overflow-y-hidden overscroll-contain scroll-smooth [scrollbar-width:none] ${zoomed ? "overflow-x-hidden" : "overflow-x-auto"}`}
      >
        {images.map((image, position) => {
          const large = zoomed && position === index;
          return (
            // Khi phóng to, khung này nhận focus để cuộn được bằng phím mũi tên.
            <div
              key={image.src}
              inert={position !== index}
              {...(large && { tabIndex: 0, role: "region", "aria-labelledby": captionId })}
              className={`flex w-full shrink-0 snap-center snap-always focus-visible:-outline-offset-2 ${large ? "overflow-auto overscroll-contain" : "overflow-hidden"}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={position === start ? "eager" : "lazy"}
                draggable={false}
                onClick={onImageClick}
                style={large ? { width: `min(${image.width}px, 250vw)` } : undefined}
                className={`m-auto shrink-0 ${large ? "h-auto max-w-none cursor-zoom-out" : "h-auto max-h-full w-auto max-w-full cursor-zoom-in"}`}
              />
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-[auto_1fr_auto] items-center border-t border-border px-2 py-1">
        <button
          type="button"
          aria-label={labels.previous}
          aria-disabled={index === 0}
          onClick={() => show(index - 1)}
          className={controlClass}
        >
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <p id={captionId} aria-live="polite" className="px-2 py-2 text-center text-caption text-secondary">
          {images[index].caption}
        </p>
        <button
          type="button"
          aria-label={labels.next}
          aria-disabled={index === images.length - 1}
          onClick={() => show(index + 1)}
          className={controlClass}
        >
          <ArrowRight aria-hidden="true" size={20} />
        </button>
      </div>
    </dialog>
  );
}
