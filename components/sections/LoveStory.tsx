import Image from "next/image";

import { Heading, Lead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { loveStory } from "@/content/client";
import { element } from "@/lib/assets";
import { viClass } from "@/lib/typography";

type Chapter = (typeof loveStory.chapters)[number];

/** Hình vẽ nét đứng cạnh tiêu đề một mốc. */
function Sketch({ icon, className = "w-[22%] max-w-24" }: { icon: Chapter["icon"]; className?: string }) {
  const art = element(icon);
  if (!art) return null;
  return (
    <Image
      src={art.src}
      alt=""
      aria-hidden
      width={art.width ?? 400}
      height={art.height ?? 400}
      sizes="6rem"
      className={`h-auto shrink-0 ${className}`}
    />
  );
}

function ChapterHead({ chapter, align = "left" }: { chapter: Chapter; align?: "left" | "right" }) {
  return (
    <div className={`flex flex-col gap-tight ${align === "right" ? "text-right" : ""}`}>
      <p className={`type-numeral text-h4 text-tone-fg ${viClass(chapter.date)}`}>{chapter.date}</p>
      <h3 className={`type-heading ${viClass(chapter.title)}`}>{chapter.title}</h3>
    </div>
  );
}

/**
 * Chuyện tình — dòng thời gian so le dưới chùm đèn của tranh nền.
 *
 * Tranh nền (`backgroundFit: "top"` trong design) trôi cùng chữ, nên chỗ
 * trống của tranh luôn nằm đúng chỗ: tiêu đề ở khoảng trời trên cùng, chùm đèn
 * ở giữa không có chữ nào đè lên, dòng thời gian bắt đầu ngay dưới chiếc đèn
 * lớn. Khoảng chừa cho chùm đèn tính theo bề ngang vì ảnh co theo bề ngang.
 *
 * Mốc lẻ: chữ trái, hình vẽ sát bên phải. Mốc chẵn: hình vẽ trái, chữ phải.
 * Mốc cuối ("Hôm nay — Lễ cưới") chia hai cột: tiêu đề và nhẫn bên trái,
 * đoạn kể bên phải — nhịp kết khác đi để mắt biết câu chuyện đã tới hôm nay.
 */
export function LoveStory() {
  const chapters = loveStory.chapters;
  const last = chapters.length - 1;

  return (
    <SectionWrapper section="loveStory" width="prose" labelledBy="love-story-title">
      <Reveal className="text-center">
        <Heading level="h2" id="love-story-title" className="text-h3">
          {loveStory.title}
        </Heading>
      </Reveal>

      {/* Chừa khoảng trời cho chùm đèn của tranh — không chữ nào đè lên đèn */}
      <ol className="mt-[min(46vw,18rem)] flex flex-col gap-block">
        {chapters.map((chapter, i) => {
          if (i === last && chapters.length > 1) {
            return (
              <Reveal as="li" key={chapter.title} delay={i * 80} className="flex items-start gap-stack">
                <div className="flex w-[36%] shrink-0 flex-col gap-stack">
                  <ChapterHead chapter={chapter} />
                  <Sketch icon={chapter.icon} className="w-[70%] max-w-24" />
                </div>
                <Lead className="text-tone-accent">{chapter.body}</Lead>
              </Reveal>
            );
          }

          const flip = i % 2 === 1;
          return (
            <Reveal as="li" key={chapter.title} delay={i * 80} className="flex flex-col gap-stack">
              <div className={`flex items-center gap-stack ${flip ? "justify-between" : ""}`}>
                {flip ? <Sketch icon={chapter.icon} /> : null}
                <ChapterHead chapter={chapter} align={flip ? "right" : "left"} />
                {flip ? null : <Sketch icon={chapter.icon} />}
              </div>
              <Lead className={`text-tone-accent ${flip ? "pl-[22%]" : "pl-[12%]"}`}>{chapter.body}</Lead>
            </Reveal>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}
