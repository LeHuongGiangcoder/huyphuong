import Image from "next/image";

import { lanternFlight as F } from "@/content/client";
import { element } from "@/lib/assets";

/**
 * Chiếc đèn giấy lớn bay nhường chỗ cho chữ — đặt làm con đầu tiên trong một
 * <SectionWrapper>. Ba lớp lồng nhau, mỗi lớp một việc:
 *
 *   [data-flight]        neo ở tâm đèn, GSAP dời nó theo đường bay
 *     dịch -50%/-50%     để tâm canvas PNG trùng điểm neo
 *       [data-flight-float]  chỉ dành cho nhịp lơ lửng sau khi dừng
 *         quầng sáng (sau) + đèn PNG (trước)
 *
 * File này chỉ dựng markup; chuyển động nằm ở components/ui/Motion.tsx.
 * Vị trí CSS mặc định là điểm cuối `to`, nên tắt JS hay giảm chuyển động vẫn
 * thấy đúng bố cục tĩnh.
 */
export function LanternFlight() {
  const art = element(F.lantern);
  const halo = element(F.halo);
  if (!art?.width || !art.height) return null;

  const spec = {
    from: F.from,
    via: F.via,
    to: F.to,
    start: F.start,
    duration: F.duration,
    ease: F.ease,
    tilt: F.tilt,
    reveal: F.reveal,
    idle: F.idle,
  };

  return (
    /* Cắt theo khung section, mép trên tan vào đêm như ảnh nền immersive */
    <div aria-hidden className="fade-edges-y pointer-events-none absolute inset-0 -z-10 overflow-clip">
      {/* Khung toạ độ: cả section trên điện thoại, một cột dọc giữa màn trên desktop
          để đèn không phình theo màn ngang */}
      <div data-flight-stage className="absolute inset-y-0 left-1/2 w-full max-w-prose -translate-x-1/2">
      <div
        data-flight={JSON.stringify(spec)}
        className="absolute origin-top-left will-change-transform"
        style={{
          left: `${F.to.x * 100}%`,
          top: `${F.to.y * 100}%`,
          width: `${F.width * 100}%`,
          aspectRatio: `${art.width} / ${art.height}`,
        }}
      >
        <div className="absolute inset-0 -translate-x-1/2 -translate-y-1/2">
          <div data-flight-float className="absolute inset-0 origin-[50%_80%]">
            {halo ? (
              /* Quầng sáng lớn hơn thân đèn 70%, đi cùng đèn, không tự nhấp nháy */
              <div className="absolute -inset-[35%]">
                <Image src={halo.src} alt="" fill unoptimized className="object-fill" />
              </div>
            ) : null}
            <Image
              data-flight-art
              src={art.src}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 48rem) 90vw, 32rem"
              /* Nhoè rất nhẹ cho mép đèn hoà vào vân giấy màu nước */
              className="object-contain blur-[0.35px]"
            />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
