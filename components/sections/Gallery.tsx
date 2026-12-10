"use client";

import { useEffect, useRef, useState } from "react";

import { Caption, SectionHead } from "@/components/ui/Heading";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { gallery } from "@/content/client";

/** Cuộn quá bấy nhiêu px thì coi như khách đã hiểu là kéo ngang được. */
const SEEN = 24;
/** Cú đẩy mồi: nhích dải ảnh một nhịp rồi trả về chỗ cũ. */
const NUDGE = 56;

/*
  Bề rộng từng dáng khung. Khung vuông rộng gấp 1.5 khung dọc 2:3 nên hai dáng
  cao bằng nhau — dải ảnh thẳng hàng dù xen ảnh ngang.
*/
const SHAPE = {
  portrait: { ratio: "2 / 3", width: "w-[62%] sm:w-[18rem]", sizes: "(max-width: 40rem) 62vw, 18rem" },
  square: { ratio: "1 / 1", width: "w-[93%] sm:w-[27rem]", sizes: "(max-width: 40rem) 93vw, 27rem" },
} as const;

/**
 * Album ảnh, xếp thành một dải kéo ngang trên trời đèn tím.
 *
 * Lần đầu dải ảnh lọt vào khung nhìn, nó tự nhích một nhịp rồi trả về — nói
 * "kéo ngang được" bằng chuyển động nhanh hơn mọi dòng chữ. Ai tắt hiệu ứng
 * thì bỏ qua cú đẩy này, chỉ còn dòng gợi ý. Chạm một ảnh để mở bản đủ khung
 * (Lightbox), vuốt tiếp trong đó để xem cả album.
 */
export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);
  const [viewing, setViewing] = useState<number | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (track.scrollLeft > SEEN) return;
        track.scrollTo({ left: NUDGE, behavior: "smooth" });
        window.setTimeout(() => track.scrollTo({ left: 0, behavior: "smooth" }), 620);
      },
      { threshold: 0.35 },
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper section="gallery" width="bleed" labelledBy="gallery-title">
      <div className="container-site">
        <SectionHead
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          titleId="gallery-title"
          intro={gallery.note}
        />
      </div>

      <Reveal>
        <div
          ref={trackRef}
          className="reel mx-0 items-center px-gutter py-stack"
          tabIndex={0}
          role="group"
          aria-label={gallery.title}
          onScroll={(event) => setMoved(event.currentTarget.scrollLeft > SEEN)}
        >
          {gallery.shots.map((shot, i) => {
            const shape = SHAPE[shot.shape ?? "portrait"];
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setViewing(i)}
                aria-label={`${gallery.viewer.label}: ${shot.alt}`}
                aria-haspopup="dialog"
                className={`block cursor-zoom-in ${shape.width}`}
              >
                <ImageFrame
                  src={shot.src}
                  alt={shot.alt}
                  ratio={shape.ratio}
                  focus={shot.focus}
                  tilt={i % 2 === 0 ? -1.5 : 1.5}
                  sizes={shape.sizes}
                />
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="container-site pt-stack text-center">
        <Caption
          className="flex items-center justify-center gap-tight transition-opacity duration-500"
          style={{ opacity: moved ? 0 : 1 }}
        >
          {gallery.hint}
          <span aria-hidden className="animate-nudge">
            →
          </span>
        </Caption>
      </div>

      <Lightbox
        shots={gallery.shots}
        index={viewing}
        labels={gallery.viewer}
        onClose={() => setViewing(null)}
      />
    </SectionWrapper>
  );
}
