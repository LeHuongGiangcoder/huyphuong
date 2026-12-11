import type { CSSProperties } from "react";

import { Caption, Lead, SectionHead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { dresscode } from "@/content/client";

/**
 * "Dress to Celebrate": bảng màu và một lời nhắn. Mỗi ô màu mang dáng hình
 * `dresscode.swatchShape` nhưng đổi sang đúng mã màu, kèm tên và mã bên dưới.
 *
 * Màu chấm đọc hex thẳng từ client.ts — đây là chỗ duy nhất trong site được
 * phép nhận mã màu từ nội dung, vì bảng màu là nội dung của khách chứ không
 * phải theme của site. Mã màu đi qua biến `--swatch`, phần dáng màu nước nằm
 * ở `.swatch-shape` trong globals.css.
 */
export function Dresscode() {
  return (
    <SectionWrapper
      section="dresscode"
      width="prose"
      labelledBy="dresscode-title"
      className="flex flex-col"
    >
      <SectionHead title={dresscode.title} titleId="dresscode-title" subtitle={dresscode.subtitle} />

      {dresscode.swatches.length > 0 ? (
        <Reveal delay={90}>
          {/* Ba ô một hàng; hàng cuối thiếu ô thì căn giữa thay vì dồn trái */}
          <ul className="mx-auto flex max-w-[22rem] flex-wrap justify-center gap-y-block">
            {dresscode.swatches.map((swatch) => (
              <li key={swatch.hex} className="flex w-1/3 flex-col items-center gap-tight px-tight text-center">
                <span
                  aria-hidden
                  className="swatch-shape block aspect-[1386/1135] w-full"
                  style={
                    {
                      "--swatch": swatch.hex,
                      "--swatch-shape": `url("${dresscode.swatchShape}")`,
                    } as CSSProperties
                  }
                />
                <div>
                  <Caption className="text-tone-fg">{swatch.name}</Caption>
                  <Caption className="uppercase">{swatch.hex}</Caption>
                </div>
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
