import Image from "next/image";
import type { CSSProperties } from "react";

import { Divider } from "@/components/ui/Divider";
import { Heading, Lead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { loveStory } from "@/content/client";
import { element } from "@/lib/assets";

/**
 * Chuyện tình — dòng thời gian dưới chùm đèn.
 *
 * Nền và bốn chiếc đèn do SkyBridge vẽ (`skyBridge` trong client.ts), chung
 * một bầu trời với section ngày trọng đại phía trên: tiêu đề ở khoảng trời
 * trên cùng, chùm đèn trôi lên qua đường nối, dòng thời gian bắt đầu ngay dưới
 * chùm đèn. Khoảng chừa cho chùm đèn tính theo bề ngang vì khung đèn co theo
 * bề ngang.
 *
 * Mỗi mốc là một khối căn giữa cùng một nhịp: ngày (màu nhấn) → tên mốc →
 * đoạn kể. Giữa hai mốc là một gạch có viên thoi — đọc xuôi như một lá thư.
 */
export function LoveStory() {
  const chapters = loveStory.chapters;
  const film = loveStory.film;
  const photo = loveStory.photo;

  return (
    <SectionWrapper section="loveStory" width="prose" labelledBy="love-story-title">
      {photo ? (
        /*
          Cảnh mở, trôi theo cuộn (không ghim): ảnh kín một màn hình, cuộn tiếp
          thì ảnh tan, đèn bay lên và tagline hiện ngay dưới chỗ ảnh vừa tan.
          Motion cuộn --dissolve 0 → 1, CSS chia pha (`.dissolve` trong
          globals.css). Điện thoại: ảnh cao hơn khung, neo đáy. Màn rộng: ảnh
          dọc ở giữa, hai mép tan vào trời.
        */
        <figure data-dissolve className="dissolve">
          <div className="dissolve-photo">
            <div className="absolute bottom-0 left-1/2 h-[110%] w-full -translate-x-1/2 sm:aspect-[3/4] sm:h-full sm:w-auto sm:max-w-full sm:mask-x-from-80% sm:mask-x-to-100%">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 40rem) 100vw, 75svh"
                className="object-cover"
                style={photo.focus ? { objectPosition: photo.focus } : undefined}
              />
            </div>
          </div>

          <div className="dissolve-scene">
            {/* Đèn bay lên: một cột giữa màn, rộng bằng khối chữ */}
            <div aria-hidden className="absolute inset-y-0 left-1/2 w-full max-w-prose -translate-x-1/2">
              {photo.lanterns?.map((l, i) => {
                const art = element(l.name);
                if (!art?.width || !art.height) return null;
                return (
                  <div
                    key={i}
                    className="dissolve-lantern"
                    style={
                      {
                        "--x": l.x,
                        "--w": l.w,
                        "--from": l.from,
                        "--to": l.to,
                        "--delay": l.delay,
                      } as CSSProperties
                    }
                  >
                    <Image
                      src={art.src}
                      alt=""
                      width={art.width}
                      height={art.height}
                      sizes="(max-width: 40rem) 30vw, 12rem"
                      className="animate-lantern-sway h-auto w-full"
                      style={{ animationDelay: `${-i * 1.7}s` }}
                    />
                  </div>
                );
              })}
            </div>

            <figcaption className="dissolve-caption px-gutter">
              <Heading
                level="h2"
                variant="heading"
                id="love-story-title"
                className="mx-auto max-w-prose whitespace-pre-line text-balance text-tone-accent"
              >
                {loveStory.title}
              </Heading>
            </figcaption>
          </div>
        </figure>
      ) : (
        <Reveal className="text-center">
          <Heading level="h2" id="love-story-title">
            {loveStory.title}
          </Heading>
        </Reveal>
      )}

      {/* Chừa khoảng trời cho chùm đèn của tranh — không chữ nào đè lên đèn.
          Có ảnh tiêu đề thì chùm đèn đã nằm trên ảnh, không cần chừa nữa.
          Không có mốc nào (`chapters: []`) thì bỏ hẳn dòng thời gian. */}
      {chapters.length > 0 ? (
        <ol className={`${photo ? "mt-block" : "mt-[min(46vw,18rem)]"} flex flex-col items-center gap-block`}>
          {chapters.map((chapter, i) => (
            <Reveal as="li" key={chapter.title} delay={i * 80} className="flex flex-col items-center gap-stack text-center">
              {i > 0 ? <Divider diamond className="mb-stack" /> : null}
              <div className="flex flex-col gap-tight">
                <p className="type-numeral text-lead">{chapter.date}</p>
                <h3 className="type-heading">{chapter.title}</h3>
              </div>
              <Lead className="max-w-prose text-balance text-tone-fg">{chapter.body}</Lead>
            </Reveal>
          ))}
        </ol>
      ) : null}

      {film ? (
        /*
          Thước phim khép lại câu chuyện: tràn hết bề ngang, cao đúng một màn
          hình, chạm đáy section để nối thẳng xuống album. Mở ra khi cuộn tới,
          nhoè mép khi cuộn qua, phát/tạm dừng/tagline — tất cả do Motion lo.
        */
        <figure data-film className="film mt-block -mb-section">
          <div className="film-frame">
            <video
              data-film-video
              src={film.src}
              poster={film.poster}
              aria-label={film.label}
              muted
              loop={film.loop}
              playsInline
              preload="none"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="film-veil" aria-hidden />
            {film.tagline ? (
              <>
                <div className="film-scrim" aria-hidden />
                <figcaption className="film-caption px-gutter">
                  <p className="type-script text-balance">{film.tagline}</p>
                </figcaption>
              </>
            ) : null}
          </div>
        </figure>
      ) : null}
    </SectionWrapper>
  );
}
