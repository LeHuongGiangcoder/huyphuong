import { ExperienceProvider } from "@/components/experience/ExperienceProvider";
import { GuestProvider } from "@/components/experience/GuestProvider";
import { SkyBridge } from "@/components/experience/SkyBridge";
import { Agenda } from "@/components/sections/Agenda";
import { Dresscode } from "@/components/sections/Dresscode";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { LoveStory } from "@/components/sections/LoveStory";
import { Rsvp } from "@/components/sections/Rsvp";
import { ThankYou } from "@/components/sections/ThankYou";
import { WeddingInfo } from "@/components/sections/WeddingInfo";
import { Motion } from "@/components/ui/Motion";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { design, sections, skyBridge, type SectionId } from "@/content/client";
import type { PaletteKey } from "@/content/theme";

/**
 * Mỗi section một entry. Thêm section mới thì khai tên trong `SectionId`
 * (content/client.ts) rồi thêm một dòng ở đây — không sửa gì khác.
 */
const SECTIONS: Record<SectionId, () => React.ReactNode> = {
  intro: Intro,
  hero: Hero,
  loveStory: LoveStory,
  gallery: Gallery,
  weddingInfo: WeddingInfo,
  agenda: Agenda,
  dresscode: Dresscode,
  rsvp: Rsvp,
  thankYou: ThankYou,
};

/** Màn mở thiệp phủ kín màn hình nên nó đứng ngoài <main>. */
const OVERLAYS: SectionId[] = ["intro"];

const skyVar = (key: PaletteKey) =>
  `var(--t-color-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)})`;

/**
 * Một lát của dải trời chung: gradient từ màu `sky` của section đầu lát tới
 * màu `sky` của section đứng ngay sau lát. Section không khai `sky` thì đứng
 * ngoài dải, tự tô màu phẳng như cũ.
 */
function SkySlice({ from, next, children }: { from: SectionId; next?: SectionId; children: React.ReactNode }) {
  const top = design[from].sky;
  if (!top) return <>{children}</>;
  const bottom = (next && design[next].sky) || top;
  return (
    <div
      className="sky-slice"
      style={{ "--sky-top": skyVar(top), "--sky-bottom": skyVar(bottom) } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export default function Page() {
  const gated = sections.includes("intro");
  const overlays = sections.filter((id) => OVERLAYS.includes(id));
  const flow = sections.filter((id) => !OVERLAYS.includes(id));

  return (
    <GuestProvider>
      <ExperienceProvider gated={gated}>
        {/* Toàn bộ chuyển động của trang nằm ở đây, section không tự gọi GSAP */}
        <Motion />

        {overlays.map((id) => {
          const Section = SECTIONS[id];
          return <Section key={id} />;
        })}

        <main>
          {/* Thứ tự render đúng theo mảng `sections` trong content/client.ts */}
          {flow.map((id, i) => {
            const Section = SECTIONS[id];
            // Cặp `skyBridge` đứng liền nhau thì chung một bầu trời: bọc cả hai
            if (id === skyBridge.upper && flow[i + 1] === skyBridge.lower) {
              const Lower = SECTIONS[skyBridge.lower];
              return (
                <SkySlice key={id} from={id} next={flow[i + 2]}>
                  <SkyBridge>
                    <Section />
                    <Lower />
                  </SkyBridge>
                </SkySlice>
              );
            }
            if (id === skyBridge.lower && flow[i - 1] === skyBridge.upper) return null;
            return (
              <SkySlice key={id} from={id} next={flow[i + 1]}>
                <Section />
              </SkySlice>
            );
          })}
        </main>

        <MusicToggle />
      </ExperienceProvider>
    </GuestProvider>
  );
}
