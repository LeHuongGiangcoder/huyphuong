import Image from "next/image";

import { Divider } from "@/components/ui/Divider";
import { Heading, Lead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { loveStory } from "@/content/client";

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
          Ảnh tràn hết màn hình như thước phim cuối section: mép trên/dưới nhoè
          và tan khi cuộn tới, cuộn qua — chùm đèn bay của nền vẫn lộ ra ở hai
          đầu. Điện thoại: ảnh cao hơn khung và neo đáy, phần trời trống bị cắt
          bớt. Màn rộng: ảnh dọc giữ nguyên tỉ lệ ở giữa, hai mép tan vào nền.
          Tiêu đề nằm trên phần trời còn lại, có dải phủ tối cho dễ đọc.
        */
        <figure data-film className="film">
          {/* Khung trong suốt: màn rộng chỉ có cột ảnh dọc ở giữa, hai bên lộ trời và đèn */}
          <div className="film-frame bg-transparent">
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
            <div className="film-veil" aria-hidden />
            <div aria-hidden className="absolute inset-0 bg-linear-to-b from-night/85 via-night/45 via-30% to-transparent to-50%" />
            <figcaption className="absolute inset-x-0 top-0 px-gutter pt-section text-center">
              <Heading level="h2" id="love-story-title" className="mx-auto max-w-prose text-balance text-ivory">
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
          Có ảnh tiêu đề thì chùm đèn đã nằm trên ảnh, không cần chừa nữa. */}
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
