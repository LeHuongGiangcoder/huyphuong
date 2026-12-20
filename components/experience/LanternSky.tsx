"use client";

import { useEffect, useRef } from "react";

import { useExperience } from "@/components/experience/ExperienceProvider";
import { lanternScene as S } from "@/content/client";
import { clamp, ease, elapsedSince, pausedSoFar, REDUCED_SPEED } from "@/lib/lanternClock";

/** Toạ độ thiết kế gốc của gói motion — kích thước đèn tính theo khung này. */
const DESIGN_W = 1080;
const DESIGN_H = 1920;

type Sprite = "on" | "left" | "right";

type Lantern = {
  x: number;
  y: number;
  w: number;
  angle: number;
  phase: number;
  speed: number;
  sway: number;
  delay: number;
  opacity: number;
  sprite: Sprite;
};

type Spark = { x: number; y: number; vx: number; vy: number; born: number; life: number; size: number };

/** Bố cục cố định theo seed: preview và production luôn ra cùng một bầu trời. */
function makeLanterns(): Lantern[] {
  let seed = S.seed;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const normal = () => (rand() + rand() + rand() + rand() - 2) * 1.55;
  const sprites: Sprite[] = ["on", "left", "right"];
  const T = S.timeline;

  return Array.from({ length: S.lanternCount }, (_, i) => {
    const c = S.clusters[i % S.clusters.length];
    const clustered = rand() < 0.72;
    const x = clamp(clustered ? c.x + normal() * c.sx : rand(), -0.035, 1.035);
    const y = clamp(clustered ? c.y + normal() * c.sy : rand() * 0.88, 0.025, 0.9);
    const r = rand();
    // Đa số nhỏ ở xa, một số vừa, rất ít đèn lớn
    const w = r < 0.72 ? 8 + rand() * 14 : r < 0.97 ? 24 + rand() * 34 : 64 + rand() * 31;
    // Đèn gần (to) trôi nhanh hơn đèn xa — cả bầu trời cùng bay lên, có chiều sâu
    const depth = 0.55 + w / 70;
    return {
      x,
      y,
      w,
      angle: (rand() - 0.5) * 0.42,
      phase: rand() * Math.PI * 2,
      speed: (16 + rand() * 22) * depth,
      sway: 10 + rand() * 14,
      delay: T.reveal - 300 + (1 - y) * 2400 + rand() * 1100,
      opacity: 0.45 + rand() * 0.5,
      sprite: sprites[i % 3],
    };
  });
}

/** ease vào ra kiểu máy quay: chậm lúc đầu, chậm lúc dừng */
const easeInOut = (n: number) => {
  const x = clamp(n);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};

/**
 * Nền của hero: trời watercolor → ánh chân trời → canvas (đèn trời + vòm sáng)
 * → chùa. Một "camera" chung cho cả ba lớp: sau khi đèn lớn bay đi, camera
 * tiến lại gần tháp, rồi một vòm sáng chạy theo hình bán nguyệt qua đỉnh tháp
 * và tên cô dâu chú rể hiện phía trên.
 *
 * Camera tính theo vị trí thật của đỉnh tháp trên màn hình, nên máy dọc, máy
 * ngang hay desktop đều dừng với tháp ở giữa, không tháp nào bị cắt mất.
 * Trang không có cổng mở thiệp thì cảnh vào thẳng trạng thái cuối.
 */
export function LanternSky() {
  const { opened, openedAt } = useExperience();
  const rootRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const templeLayerRef = useRef<HTMLDivElement>(null);
  const templeRef = useRef<HTMLImageElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const sky = skyRef.current;
    const canvas = canvasRef.current;
    const templeLayer = templeLayerRef.current;
    const temple = templeRef.current;
    const horizon = horizonRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !sky || !canvas || !templeLayer || !temple || !horizon || !ctx) return;

    const section = root.parentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const T = S.timeline;
    const lanterns = makeLanterns();
    const images: Partial<Record<Sprite, HTMLImageElement>> = {};
    const sparks: Spark[] = [];
    const mountedAt = performance.now();
    const pausedAtOpen = pausedSoFar();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let alive = true;
    let lastSpark = 0;

    /** Hình học của cảnh — tính lại mỗi khi đổi kích thước màn hình. */
    const geo = { ox: 0, oy: 0, zoom: 1, cx: 0, cy: 0, r: 0 };

    for (const key of ["on", "left", "right"] as const) {
      const img = new Image();
      img.onload = () => {
        if (alive) images[key] = img;
      };
      img.src = S.assets[key];
    }

    const layout = () => {
      const box = root.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      // Đỉnh tháp lúc chưa zoom (offset* không bị transform ảnh hưởng)
      const tipX = temple.offsetLeft + temple.offsetWidth * S.templeTip.x;
      const tipY = temple.offsetTop + temple.offsetHeight * S.templeTip.y;
      if (!temple.offsetHeight) return;

      // Zoom sao cho đỉnh tháp dừng ở độ cao `camera.tipY`
      const oy = height * 0.985;
      const zoom = Math.max(S.camera.minZoom, (oy - height * S.camera.tipY) / (oy - tipY));
      // Gốc ngang chọn để tháp trôi về giữa màn hình trong lúc tiến lại
      const ox = (width / 2 - tipX * zoom) / (1 - zoom);
      const r = Math.min(width * S.arc.radiusW, height * S.arc.radiusH);
      const finalTipY = oy + (tipY - oy) * zoom;

      Object.assign(geo, { ox, oy, zoom, cx: width / 2, cy: finalTipY + r * 0.9, r });

      // Hero đặt tên ngay trên đỉnh vòm
      section?.style.setProperty("--arc-apex", `${geo.cy - r}px`);
      const origin = `${ox}px ${oy}px`;
      sky.style.transformOrigin = origin;
      templeLayer.style.transformOrigin = origin;
    };

    const observer = new ResizeObserver(layout);
    observer.observe(root);
    if (!temple.complete) temple.addEventListener("load", layout, { once: true });
    layout();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);

    const drawArc = (t: number, now: number) => {
      const p = easeInOut((t - T.arcStart) / T.arcDuration);
      if (p === 0) return;
      const { cx, cy, r } = geo;
      const k = Math.sqrt((width * height) / (DESIGN_W * DESIGN_H));
      // Đi từ dưới mép trái, qua đỉnh tháp, xuống sau mép phải (hai đầu khuất sau chùa)
      const from = Math.PI - 0.28;
      const to = Math.PI * 2 + 0.28;
      const head = from + (to - from) * p;
      const settled = t > T.arcStart + T.arcDuration;
      const shimmer = 0.82 + Math.sin(now / 900) * 0.12;

      // Hai chân vòm tan dần — trên màn rộng chùa không đủ cao để che chúng
      const fadeFeet = (rgb: string, alpha: number) => {
        const g = ctx.createLinearGradient(0, cy, 0, cy + r * 0.24);
        g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        return g;
      };

      ctx.save();
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(247, 187, 105, 0.9)";

      // Quầng mềm bên ngoài, cho vòm có cảm giác phát sáng chứ không phải nét vẽ
      ctx.shadowBlur = 0;
      ctx.strokeStyle = fadeFeet("247, 187, 105", settled ? 0.22 * shimmer : 0.26);
      ctx.lineWidth = Math.max(8, 22 * k);
      ctx.beginPath();
      ctx.arc(cx, cy, r, from, head);
      ctx.stroke();

      // Vệt sáng còn lại sau đầu sao
      ctx.shadowBlur = 14 * k * 2;
      ctx.strokeStyle = fadeFeet("255, 236, 200", settled ? shimmer : 0.85);
      ctx.lineWidth = Math.max(1.4, 3 * k);
      ctx.beginPath();
      ctx.arc(cx, cy, r, from, head);
      ctx.stroke();

      if (!settled) {
        // Đoạn ngay sau đầu sao sáng và dày hơn
        ctx.lineWidth = Math.max(2.4, 6 * k);
        ctx.strokeStyle = "rgba(255, 248, 230, 0.95)";
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.max(from, head - 0.35), head);
        ctx.stroke();

        // Đầu sao
        const hx = cx + Math.cos(head) * r;
        const hy = cy + Math.sin(head) * r;
        const glow = Math.max(10, 26 * k);
        const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, glow);
        g.addColorStop(0, "rgba(255, 255, 255, 1)");
        g.addColorStop(0.25, "rgba(255, 228, 170, 0.9)");
        g.addColorStop(1, "rgba(247, 187, 105, 0)");
        ctx.shadowBlur = 0;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(hx, hy, glow, 0, Math.PI * 2);
        ctx.fill();

        // Bụi sáng rơi khỏi đầu sao
        if (now - lastSpark > 16 && !reduced.matches) {
          lastSpark = now;
          for (let i = 0; i < 3; i++) {
            sparks.push({
              x: hx,
              y: hy,
              vx: -Math.sin(head) * (3 + Math.random() * 7) + (Math.random() - 0.5) * 6,
              vy: 2 + Math.random() * 6,
              born: now,
              life: 1800 + Math.random() * 2200,
              size: (0.8 + Math.random() * 1.8) * Math.max(1, k * 2),
            });
          }
        }
      }

      // Vẽ xong rồi vòm vẫn rắc kim tuyến: mỗi hạt rời ra từ một điểm ngẫu nhiên
      // trên vòm rồi rơi xuống, cùng kiểu với lúc đầu sao đang vẽ
      if (settled && now - lastSpark > 45 && !reduced.matches) {
        lastSpark = now;
        const count = 1 + (Math.random() < 0.5 ? 1 : 0);
        for (let i = 0; i < count; i++) {
          const a = from + (to - from) * (0.08 + Math.random() * 0.84);
          sparks.push({
            x: cx + Math.cos(a) * r,
            y: cy + Math.sin(a) * r,
            vx: -Math.sin(a) * (2 + Math.random() * 5) + (Math.random() - 0.5) * 5,
            vy: 2 + Math.random() * 6,
            born: now,
            life: 1800 + Math.random() * 2200,
            size: (0.8 + Math.random() * 1.8) * Math.max(1, k * 2),
          });
        }
      }

      ctx.shadowBlur = 0;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = (now - s.born) / s.life;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const sec = (now - s.born) / 1000;
        const x = s.x + s.vx * sec;
        const y = s.y + s.vy * sec + 3 * sec * sec;
        const twinkle = 0.6 + 0.4 * Math.sin(now / 70 + i);
        ctx.fillStyle = `rgba(255, 240, 210, ${(1 - age) * twinkle})`;
        ctx.beginPath();
        ctx.arc(x, y, s.size * (1 - age * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (document.hidden || !visible) return;

      const instant = opened && openedAt === null;
      let t = -1;
      if (instant) {
        t = T.complete;
      } else if (openedAt !== null) {
        const real = elapsedSince(openedAt, pausedAtOpen, now);
        t = reduced.matches ? real * REDUCED_SPEED : real;
      }
      // Đèn trời trôi theo đồng hồ thật, kể cả lúc timeline đang giữ cho video
      const seconds = (now - mountedAt) / 1000;

      // Camera
      const cam = t < 0 ? 0 : ease((t - T.cameraStart) / T.cameraDuration);
      const zoom = 1 + (geo.zoom - 1) * cam;
      const transform = `scale(${zoom})`;
      sky.style.transform = transform;
      templeLayer.style.transform = transform;

      // Chùa và ánh chân trời hiện theo màn đêm tan
      const lit = t < 0 ? 0 : ease((t - T.reveal) / 2800);
      temple.style.opacity = String(lit);
      temple.style.filter = `brightness(${0.72 + 0.18 * lit})`;
      horizon.style.opacity = String(lit);

      // Đặt lại hệ toạ độ MỖI khung hình: iPhone thiếu bộ nhớ hoặc chuyển app có
      // thể thu hồi canvas rồi trả lại với transform mặc định — chỉ đặt một lần
      // ở layout() thì cảnh co còn một nửa và đèn kéo vệt vì không xoá hết canvas
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (t < 0) return;

      const s = Math.sqrt((width * height) / (DESIGN_W * DESIGN_H));
      const wrap = height + 200 * s;

      ctx.save();
      // Đèn trời đi cùng camera, vẽ thẳng bằng toạ độ canvas nên vẫn nét khi zoom
      ctx.translate(geo.ox, geo.oy);
      ctx.scale(zoom, zoom);
      ctx.translate(-geo.ox, -geo.oy);

      for (const p of lanterns) {
        const img = images[p.sprite];
        const alpha = ease((t - p.delay) / 1800);
        if (!img || alpha === 0) continue;

        let x = p.x * width + Math.sin(seconds * 0.22 + p.phase) * p.sway * s;
        let y = p.y * height;
        if (!reduced.matches) {
          y -= seconds * p.speed * s;
          y = ((((y + 100 * s) % wrap) + wrap) % wrap) - 100 * s;
          y += Math.sin(seconds * 0.3 + p.phase) * 8 * s;
          x += Math.sin(seconds * 0.11 + p.phase * 2) * 6 * s;
        }

        const w = p.w * s;
        const h = (w * 4) / 3;
        ctx.save();
        // Độ trong theo chiều sâu là của bản thiết kế gốc: đèn xa mờ hơn đèn gần
        ctx.globalAlpha = alpha * p.opacity;
        ctx.translate(x, y);
        ctx.rotate(p.angle + Math.sin(seconds * 0.4 + p.phase) * 0.05);
        ctx.drawImage(img, -w / 2, -h / 2, w, h);
        ctx.restore();
      }
      ctx.restore();

      drawArc(t, now);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
    };
  }, [opened, openedAt]);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Đáy TRỜI tan hết trước khi chạm mép section, lộ dải trời chung phía sau.
          Tan bằng mask chứ không phủ màu lên: phủ thì ở màn hình tỉ lệ lẻ, tranh
          rò ra một đường kẻ 1px đúng chỗ nối với section sau. */}
      <div className="fade-sky-bottom absolute inset-0">
        <div ref={skyRef} className="absolute inset-0 will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element -- ảnh nền đã tối ưu sẵn ở 1080×1920 */}
          <img src={S.assets.sky} alt="" className="sky-grade-night absolute inset-0 size-full object-cover" />
          <div ref={horizonRef} className="night-horizon absolute -inset-x-[20%] top-[64%] -bottom-[20%] opacity-0" />
        </div>
        {/* Màn đêm phủ nửa trên KHUNG NHÌN (không theo tranh: camera phóng vào chùa
            thì màn hình chỉ còn thấy phần dưới, đúng vùng tranh ngả hồng) — sắc tím
            hồng chỉ còn ở dải chân trời sau chùa, ở cả lúc đèn bay lẫn lúc hero */}
        <div className="sky-shade-top absolute inset-0" />
      </div>
      <canvas ref={canvasRef} className="fade-bottom-edge absolute inset-0 size-full" />
      {/* Mép tan đặt ở khung ĐỨNG YÊN chứ không ở ảnh: camera phóng ảnh lên thì
          dải tan vẫn nằm gọn sát đáy màn hình, phần chùa phía trên giữ nguyên màu */}
      <div className="fade-bottom-edge absolute inset-0">
        <div ref={templeLayerRef} className="absolute inset-0 will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={templeRef}
            src={S.assets.temple}
            alt=""
            /* Căn giữa bằng calc chứ không translate: layout() đọc offsetLeft để tìm đỉnh tháp */
            className="absolute -bottom-[0.7%] left-[calc(50%-min(55%,55svh))] w-[min(110%,110svh)] opacity-0"
          />
        </div>
      </div>
    </div>
  );
}
