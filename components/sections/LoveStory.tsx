import Image from "next/image";

import { Heading, Lead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { loveStory } from "@/content/client";
import { element } from "@/lib/assets";
import { viClass } from "@/lib/typography";

/**
 * Chuyện tình, kể bằng một dòng thời gian so le: mốc lẻ chữ bên trái hình vẽ
 * bên phải, mốc chẵn đảo lại — mắt đi theo hình chữ Z xuống dưới, như đọc
 * một trang nhật ký. Mỗi mốc có một hình vẽ nét (bó hoa, đèn trời, nhẫn).
 */
export function LoveStory() {
  return (
    <SectionWrapper section="loveStory" width="prose" labelledBy="love-story-title">
      <Reveal className="mb-block text-center">
        <Heading level="h2" id="love-story-title" className="text-h3">
          {loveStory.title}
        </Heading>
      </Reveal>

      <ol className="flex flex-col gap-block">
        {loveStory.chapters.map((chapter, i) => {
          const flip = i % 2 === 1;
          const art = element(chapter.icon);
          return (
            <Reveal as="li" key={chapter.title} delay={i * 80} className="flex flex-col gap-stack">
              <div className={`flex items-center gap-stack ${flip ? "flex-row-reverse text-right" : ""}`}>
                <div className="flex flex-1 flex-col gap-tight">
                  <p className={`type-numeral text-h4 text-tone-fg ${viClass(chapter.date)}`}>{chapter.date}</p>
                  <h3 className={`type-heading ${viClass(chapter.title)}`}>{chapter.title}</h3>
                </div>
                {art ? (
                  <Image
                    src={art.src}
                    alt=""
                    aria-hidden
                    width={art.width ?? 400}
                    height={art.height ?? 400}
                    sizes="7rem"
                    className="h-auto w-24 shrink-0 sm:w-28"
                  />
                ) : null}
              </div>
              <Lead className={`text-tone-accent ${flip ? "pr-block text-right" : "pl-block"}`}>{chapter.body}</Lead>
            </Reveal>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}
