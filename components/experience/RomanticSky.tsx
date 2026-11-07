"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { romanticSky as R } from "@/content/client";
import { background, element } from "@/lib/assets";

type Box = [number, number, number, number];

const mod = (a: number, n: number) => ((a % n) + n) % n;
const TAU = Math.PI * 2;

/**
 * Trời đèn của màn cuối — bộ Romantic Lantern & Cloud Kit.
 *
 * Xếp lớp: tranh nền đứng yên → hai lớp mây → đèn xa → đèn trung và gần.
 * Cả cảnh dính vào khung nhìn (sticky, cao một màn hình) nên chữ cuộn qua
 * một bầu trời đứng yên. Khung toạ độ giữ đúng tỉ lệ 941 × 1672 của tranh:
 * điện thoại cầm dọc thì nó phủ kín (hai mép bị cắt chút ít, đèn sát cạnh
 * vốn được phép cắt), màn ngang thì nó thành một cột giữa, tranh nền vẫn phủ kín.
 *
 * Mỗi sprite hai lớp: lớp ngoài giữ vị trí bay và chao ngang, lớp trong chỉ
 * giữ góc nghiêng. Đèn bay lên đều theo thời gian (không theo cuộn), lặp ở
 * ngoài khung, không bao giờ quay xuống. Một requestAnimationFrame cho cả
 * cảnh, dừng khi cảnh ra khỏi màn hình hoặc tab ẩn, chạy tiếp từ chỗ cũ.
 * Giảm chuyển động hoặc tắt JS thì vẫn thấy bố cục tĩnh ở giây 0.
 */
export function RomanticSky() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sky = background(R.background);
  const halo = element(R.halo);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const find = (id: string) => {
      const el = stage.querySelector<HTMLElement>(`[data-id="${id}"]`);
      return {
        el,
        float: el?.querySelector<HTMLElement>("[data-float]") ?? null,
      };
    };
    const lanterns = R.lanterns.map((s) => ({ s, ...find(s.id) }));
    const clouds = R.clouds.map((s) => ({ s, ...find(s.id) }));
    const span = R.wrap.bottom - R.wrap.top;

    let W = stage.clientWidth;
    let H = stage.clientHeight;
    let t = 0;
    let raf = 0;
    let last = 0;
    let visible = false;
    let ready = false;
    let destroyed = false;

    const place = (
      el: HTMLElement | null,
      float: HTMLElement | null,
      x: number,
      y: number,
      deg: number,
    ) => {
      if (!el) return;
      el.style.left = "0px";
      el.style.top = "0px";
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (float) float.style.transform = `rotate(${deg}deg)`;
    };

    const draw = () => {
      const time = media.matches ? 0 : t;
      for (const { s, el, float } of lanterns) {
        const a = (time * TAU) / s.period + s.phase;
        const ny = R.wrap.top + mod(s.y - R.wrap.top - s.speed * R.speedScale * time, span);
        place(
          el,
          float,
          s.x * W + Math.sin(a) * s.sway,
          ny * H + Math.sin(a * 0.83) * s.sway * 0.7,
          Math.sin(a * 0.71) * 0.7,
        );
      }
      for (const { s, el, float } of clouds) {
        place(
          el,
          float,
          s.x * W + Math.sin((time * TAU) / s.periodX + s.phase) * s.ax,
          s.y * H + Math.sin((time * TAU) / s.periodY + s.phase * 0.63) * s.ay,
          Math.sin((time * TAU) / 31 + s.phase) * 0.15,
        );
      }
    };

    const canRun = () => ready && visible && !destroyed && !document.hidden && !media.matches;
    const frame = (now: number) => {
      raf = 0;
      if (!canRun()) {
        last = 0;
        return;
      }
      // Kẹp bước thời gian: quay lại sau khi bị dừng thì không nhảy cóc
      const dt = last ? Math.min(now - last, 48) : 16.67;
      last = now;
      t += dt / 1000;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && canRun()) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      draw();
      wake();
    };
    const onVisibility = () => (document.hidden ? stop() : wake());
    const onMotion = () => {
      stop();
      draw();
      wake();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) wake();
        else stop();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(stage);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onMotion);

    draw();
    Promise.all([...stage.querySelectorAll("img")].map((img) => img.decode().catch(() => {}))).then(
      () => {
        if (destroyed) return;
        ready = true;
        measure();
      },
    );

    return () => {
      destroyed = true;
      stop();
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onMotion);
    };
  }, []);

  const sprite = (
    s: {
      id: string;
      name: string;
      x: number;
      y: number;
      w: number;
      opacity: number;
      blur: number;
    },
    glow: boolean,
  ) => {
    const art = element(s.name);
    const box = (R.body as Record<string, Box | undefined>)[s.name];
    if (!art?.width || !art.height || !box) return null;
    const [left, top, right, bottom] = box;
    const bw = right - left;
    const bh = bottom - top;
    return (
      <div
        key={s.id}
        data-id={s.id}
        className="absolute will-change-transform"
        style={{
          left: `${s.x * 100}%`,
          top: `${s.y * 100}%`,
          width: `${s.w * 100}%`,
          aspectRatio: `${bw} / ${bh}`,
          /* Tâm thân đèn trùng điểm neo. Viết thẳng transform chứ không dùng
             utility translate của Tailwind — JS ghi đè đúng thuộc tính này */
          transform: "translate(-50%, -50%)",
          // Chiều sâu do bộ kit đặt: đèn xa nhạt, đèn gần đậm
          opacity: s.opacity,
        }}
      >
        <div data-float className="absolute inset-0 origin-[50%_70%]">
          {glow && halo ? (
            /* Quầng sáng gấp 1.8 lần thân đèn, đi cùng đèn, không nhấp nháy */
            <div className="absolute -inset-[40%]" style={{ opacity: 0.78 }}>
              <Image src={halo.src} alt="" fill unoptimized className="object-fill" />
            </div>
          ) : null}
          <Image
            src={art.src}
            alt=""
            width={art.width}
            height={art.height}
            sizes={s.w > 0.2 ? "(max-width: 40rem) 60vw, 24rem" : "(max-width: 40rem) 30vw, 12rem"}
            className="absolute max-w-none"
            style={{
              width: `${(art.width / bw) * 100}%`,
              height: `${(art.height / bh) * 100}%`,
              left: `${(-left / bw) * 100}%`,
              top: `${(-top / bh) * 100}%`,
              /* Nhoè rất nhẹ cho mép hoà vào màu nước — xa hơn nhoè hơn */
              filter: `blur(${s.blur}px)`,
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-clip">
      <div className="fade-top sticky top-0 h-[100lvh] overflow-clip">
        {sky ? <Image src={sky.src} alt="" fill sizes="100vw" className="object-cover" /> : null}
        <div
          ref={stageRef}
          className="absolute top-0 left-1/2 h-full -translate-x-1/2"
          style={{
            aspectRatio: sky?.width && sky.height ? `${sky.width} / ${sky.height}` : "941 / 1672",
          }}
        >
          <div className="absolute inset-0">{R.clouds.map((c) => sprite(c, false))}</div>
          <div className="absolute inset-0">{R.lanterns.map((l) => sprite(l, true))}</div>
        </div>
      </div>
    </div>
  );
}
