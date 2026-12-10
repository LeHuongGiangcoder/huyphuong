"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type LightboxShot = { src: string; alt: string };

type Labels = { label: string; close: string; prev: string; next: string };

/**
 * Màn xem ảnh lớn, phủ kín màn hình. Dùng <dialog> gốc của trình duyệt nên
 * có sẵn bẫy focus, phím Esc và nút Back trên Android không cần thư viện.
 *
 * Ảnh xếp thành một băng cuộn ngang có snap — vuốt là cuộn gốc của trình
 * duyệt, mượt như app ảnh. Chỉ ảnh đang xem và hai ảnh kề bên được gắn vào
 * DOM: iPhone giải nén mỗi ảnh lớn thành vài MB RAM, gắn cả album một lúc là
 * Safari tự tải lại trang.
 *
 * `index` = null là đóng.
 */
export function Lightbox({
  shots,
  index,
  labels,
  onClose,
}: {
  shots: LightboxShot[];
  index: number | null;
  labels: Labels;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const open = index !== null;

  /* Mở: hiện dialog rồi nhảy thẳng tới ảnh được chạm, không cuộn qua các ảnh trước */
  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog || !track) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setCurrent(index);
      track.style.scrollBehavior = "auto";
      track.scrollLeft = index * track.clientWidth;
      track.style.scrollBehavior = "";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, index]);

  const go = useCallback(
    (to: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(shots.length - 1, to));
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    },
    [shots.length],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") go(current + 1);
    if (event.key === "ArrowLeft") go(current - 1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={labels.label}
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        className="lightbox-track"
        onScroll={(event) => {
          const track = event.currentTarget;
          setCurrent(Math.round(track.scrollLeft / track.clientWidth));
        }}
      >
        {shots.map((shot, i) => (
          <figure key={shot.src} className="relative h-full w-full" aria-hidden={i !== current}>
            {open && Math.abs(i - current) <= 1 ? (
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="100vw"
                className="object-contain"
                draggable={false}
              />
            ) : null}
          </figure>
        ))}
      </div>

      <div className="lightbox-bar top-0 justify-between">
        <p className="type-note text-tone-fg tabular-nums" aria-live="polite">
          {current + 1} / {shots.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="glass flex size-tap items-center justify-center rounded-btn text-heading"
        >
          <span aria-hidden>×</span>
        </button>
      </div>

      <div className="lightbox-bar bottom-0 justify-center gap-block">
        <button
          type="button"
          onClick={() => go(current - 1)}
          disabled={current === 0}
          aria-label={labels.prev}
          className="glass flex size-tap items-center justify-center rounded-btn disabled:invisible"
        >
          <span aria-hidden>←</span>
        </button>
        <button
          type="button"
          onClick={() => go(current + 1)}
          disabled={current === shots.length - 1}
          aria-label={labels.next}
          className="glass flex size-tap items-center justify-center rounded-btn disabled:invisible"
        >
          <span aria-hidden>→</span>
        </button>
      </div>
    </dialog>
  );
}
