import Image from "next/image";
import type { ReactNode } from "react";

import { design, skyBridge as B } from "@/content/client";
import { background, element } from "@/lib/assets";

/**
 * Một bầu trời chung bọc hai section liền nhau (`skyBridge` trong client.ts).
 * page.tsx tự bọc khi hai section đó đứng cạnh nhau trong mảng `sections`.
 *
 * Xếp lớp từ dưới lên: màu đêm → tranh trên → tranh dưới (hiện dần qua đường
 * nối) → bầu trời đèn → nội dung hai section. Bố cục lưới xem `.sky-bridge`
 * trong globals.css.
 *
 * Mỗi đèn ba lớp lồng nhau, mỗi lớp một việc:
 *
 *   [data-sky-lantern]   neo ở tâm thân đèn, Motion dời nó theo cuộn
 *     dịch -50%/-50%     để tâm thân đèn trùng điểm neo
 *       [data-sky-float] chỉ dành cho độ nghiêng lơ lửng
 *         quầng sáng (sau) + đèn PNG (trước), PNG nới theo `body` để phần
 *         thân — không phải cả canvas trong suốt — rộng đúng `w`
 *
 * File này chỉ dựng markup; chuyển động nằm ở components/ui/Motion.tsx. Vị
 * trí CSS mặc định là điểm đầu của đường trôi, nên tắt JS hay giảm chuyển
 * động vẫn thấy đúng bố cục tĩnh.
 */
export function SkyBridge({ children }: { children: ReactNode }) {
  const upper = background(B.upperBackground);
  const lower = background(B.lowerBackground);
  const halo = element(B.halo);
  const ratio = lower?.width && lower.height ? `${lower.width} / ${lower.height}` : "941 / 1672";

  return (
    <div
      className="sky-bridge bg-tone-bg"
      data-tone={design[B.upper].tone}
      data-sky-bridge={JSON.stringify(B.scroll)}
    >
      {upper ? (
        <div aria-hidden className="sky-bridge-upper">
          <Image src={upper.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      ) : null}

      {lower?.width && lower.height ? (
        <div aria-hidden className="sky-bridge-lower">
          <Image
            src={lower.src}
            alt=""
            width={lower.width}
            height={lower.height}
            sizes="100vw"
            className="absolute inset-x-0 top-0 h-auto w-full"
          />
        </div>
      ) : null}

      <div aria-hidden className="sky-bridge-sky">
        {/* Khung toạ độ của đèn: mép trên là đường nối, cao bằng tranh dưới.
            Cả bề ngang trên điện thoại, một cột giữa màn trên desktop. */}
        <div
          data-sky-stage
          className="absolute top-0 left-1/2 w-full max-w-prose -translate-x-1/2"
          style={{ aspectRatio: ratio }}
        >
          {B.lanterns.map((l) => {
            const art = element(l.name);
            if (!art?.width || !art.height) return null;
            const [left, top, right, bottom] = l.body;
            const bw = right - left;
            const bh = bottom - top;
            return (
              <div
                key={l.name}
                data-sky-lantern={JSON.stringify({
                  travel: l.travel,
                  dx: l.dx,
                  amp: l.amp,
                  period: l.period,
                  phase: l.phase,
                })}
                className="absolute will-change-transform"
                style={{
                  left: `${l.x * 100}%`,
                  top: `${l.y * 100}%`,
                  width: `${l.w * 100}%`,
                  aspectRatio: `${bw} / ${bh}`,
                }}
              >
                <div className="absolute inset-0 -translate-x-1/2 -translate-y-1/2">
                  <div data-sky-float className="absolute inset-0 origin-[50%_75%]">
                    {halo ? (
                      /* Quầng sáng gấp 1.8 lần thân đèn, đi cùng đèn, không nhấp nháy */
                      <div className="absolute -inset-[40%]">
                        <Image src={halo.src} alt="" fill unoptimized className="object-fill" />
                      </div>
                    ) : null}
                    <Image
                      src={art.src}
                      alt=""
                      width={art.width}
                      height={art.height}
                      sizes="(max-width: 40rem) 60vw, 24rem"
                      className="absolute max-w-none"
                      style={{
                        width: `${(art.width / bw) * 100}%`,
                        height: `${(art.height / bh) * 100}%`,
                        left: `${(-left / bw) * 100}%`,
                        top: `${(-top / bh) * 100}%`,
                        /* Nhoè rất nhẹ cho mép đèn hoà vào màu nước — xa hơn nhoè hơn */
                        filter: `blur(${l.blur}px)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {children}
    </div>
  );
}
