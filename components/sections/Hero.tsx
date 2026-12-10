import { LanternSky } from "@/components/experience/LanternSky";
import { Caption, Eyebrow } from "@/components/ui/Heading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ceremony, couple, hero, venue } from "@/content/client";

/**
 * Trang bìa trên nền trời đèn Chiang Mai.
 *
 * Camera của LanternSky dừng gần tháp, vòm sáng chạy qua đỉnh tháp; tên cô dâu
 * chú rể nằm giữa khoảng trời phía trên vòm. LanternSky ghi vị trí đỉnh vòm
 * vào biến `--arc-apex` của section, nên khối chữ không bao giờ chạm vòm.
 *
 * Các khối gắn `data-hero` hiện ở mốc `timeline.hero`, khi màn mở thiệp gọi
 * `reveal()` — không chờ cuộn.
 */
export function Hero() {
  return (
    <SectionWrapper section="hero" flush width="bleed" labelledBy="hero-title" className="min-h-[100svh]">
      <LanternSky />

      <div className="absolute inset-x-gutter top-[6%] bottom-[calc(100%-var(--arc-apex,62%)+var(--t-space-stack))] flex flex-col items-center justify-center gap-stack text-center short:top-[3%] short:gap-tight">
        {/* Máy nằm ngang chỉ còn chỗ cho tên — lời mời nhường chỗ */}
        <Eyebrow data-reveal data-hero className="short:hidden">
          {hero.eyebrow}
        </Eyebrow>

        <h1
          id="hero-title"
          data-reveal
          data-hero
          className="type-names flex flex-col items-center short:text-title"
        >
          <span>{couple.groom}</span>
          {/* "&" của Pinyon rất bé — dùng "&" nghiêng của Old Standard, màu nhấn */}
          <span className="type-kicker text-heading">&amp;</span>
          <span>{couple.bride}</span>
        </h1>

        <div data-reveal data-hero className="flex flex-col items-center gap-tight">
          <p className="type-lead">
            {ceremony.weekday}, {ceremony.dateShort}
          </p>
          <Caption className="short:hidden">
            {ceremony.timeLabel} · {venue.name}
          </Caption>
        </div>
      </div>

      <p
        data-reveal
        data-hero
        className="absolute inset-x-0 bottom-[calc(var(--t-space-stack)+env(safe-area-inset-bottom))] type-label text-center text-ivory short:hidden"
      >
        {hero.scrollHint} ↓
      </p>
    </SectionWrapper>
  );
}
