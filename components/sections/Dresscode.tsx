import type { CSSProperties } from "react";

import { Lead, SectionHead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { dresscode } from "@/content/client";

/**
 * "Dress to Celebrate": bảng màu dạng chấm màu nước và một lời nhắn.
 *
 * Màu chấm đọc hex thẳng từ client.ts — đây là chỗ duy nhất trong site được
 * phép nhận mã màu từ nội dung, vì bảng màu là nội dung của khách chứ không
 * phải theme của site. Mã màu đi qua biến `--swatch`, phần dáng màu nước nằm
 * ở `.swatch-watercolor` trong globals.css.
 */
export function Dresscode() {
  return (
    <SectionWrapper
      section="dresscode"
      width="prose"
      labelledBy="dresscode-title"
      className="flex min-h-[100svh] flex-col justify-center"
    >
      <SectionHead title={dresscode.title} titleId="dresscode-title" subtitle={dresscode.subtitle} />

      {dresscode.swatches.length > 0 ? (
        <Reveal delay={90}>
          <ul className="mx-auto flex max-w-[20rem] flex-wrap justify-center gap-stack">
            {dresscode.swatches.map((swatch) => (
              <li key={swatch.hex} className="w-[calc(25%-var(--t-space-stack))]">
                <span
                  role="img"
                  aria-label={swatch.name}
                  className="swatch-watercolor block aspect-square w-full"
                  style={{ "--swatch": swatch.hex } as CSSProperties}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}

      <Reveal delay={160} className="mt-block text-center">
        <Lead className="mx-auto max-w-[22rem]">{dresscode.note}</Lead>
      </Reveal>
    </SectionWrapper>
  );
}
