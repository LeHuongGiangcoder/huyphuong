"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { motion } from "@/content/theme";

gsap.registerPlugin(ScrollTrigger, CustomEase);

/** Sự kiện phát ra khi khách bấm "Mở thiệp" — ExperienceProvider bắn ra. */
export const OPEN_EVENT = "glow:open";

/**
 * Toàn bộ chuyển động của trang, gom vào một chỗ:
 *
 *   [data-reveal]        hiện dần khi cuộn tới (một batch cho cả trang)
 *   [data-parallax="N"]  trôi chậm hơn trang N% khi cuộn
 *   [data-hero]          hiện khi thiệp được mở, không chờ cuộn
 *   [data-flight]        vật bay theo đường cong khi section vào khung nhìn
 *                        (LanternFlight); [data-reveal] trong section đó hiện
 *                        theo nhịp bay chứ không theo batch chung
 *   [data-milestone]     mốc thời gian: cuộn tới thì `.milestone` cha nhận
 *                        `is-lit` — đốm lửa bùng lên, mốc sáng (globals.css)
 *   [data-sky-bridge]    đèn trôi xuyên đường nối hai section theo cuộn,
 *                        lơ lửng khi dừng tay (SkyBridge)
 *
 * Section chỉ cần gắn attribute, không section nào tự gọi GSAP — nhờ vậy
 * chúng vẫn là server component và không có hai hệ animation chạy song song.
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Ai tắt hiệu ứng thì hiện hết ngay, không dựng trigger nào.
    if (reduce) {
      gsap.set("[data-reveal]", { opacity: 1 });
      for (const node of document.querySelectorAll("[data-milestone]")) {
        node.closest(".milestone")?.classList.add("is-lit");
      }
      return;
    }

    const flights = gsap.utils.toArray<HTMLElement>("[data-flight]");
    const flightSections = flights.map((node) => node.closest("section")).filter(Boolean);
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const scrollReveals = gsap.utils
        .toArray<HTMLElement>("[data-reveal]:not([data-hero])")
        .filter((node) => !flightSections.some((section) => section?.contains(node)));

      ScrollTrigger.batch(scrollReveals, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          for (const node of batch as HTMLElement[]) {
            const delay = Number(node.dataset.revealDelay ?? 0) / 1000;
            gsap.fromTo(
              node,
              { opacity: 0, y: motion.revealDistance },
              {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                delay,
                overwrite: "auto",
              },
            );
          }
        },
      });

      // Mốc thời gian: đốm lửa của mốc chạm 60% khung nhìn thì thắp mốc đó;
      // cuộn ngược lên quá mốc thì tắt lại.
      for (const node of gsap.utils.toArray<HTMLElement>("[data-milestone]")) {
        const item = node.closest(".milestone");
        if (!item) continue;
        ScrollTrigger.create({
          trigger: node,
          start: "bottom 60%",
          onEnter: () => item.classList.add("is-lit"),
          onLeaveBack: () => item.classList.remove("is-lit"),
        });
      }

      for (const node of flights) cleanups.push(flight(node));

      for (const node of gsap.utils.toArray<HTMLElement>("[data-sky-bridge]")) {
        cleanups.push(skyBridge(node));
      }

      for (const node of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
        gsap.to(node, {
          yPercent: -Number(node.dataset.parallax),
          ease: "none",
          scrollTrigger: {
            trigger: node.closest("section") ?? node,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    /*
      Hero nằm ngay dưới màn mở thiệp nên không bao giờ "cuộn tới" — nó hiện
      theo chính cú chạm mở thiệp. Nếu trang không có màn mở thiệp thì
      ExperienceProvider bắn sự kiện này ngay khi mount.
    */
    const onOpen = () => {
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          stagger: motion.revealStagger,
          delay: 0.15,
          overwrite: "auto",
        },
      );
      ScrollTrigger.refresh();
    };

    window.addEventListener(OPEN_EVENT, onOpen);

    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      for (const fn of cleanups) fn();
      ctx.revert();
    };
  }, []);

  return null;
}

type Point = { x: number; y: number };

type FlightSpec = {
  from: Point;
  via: Point;
  to: Point;
  start: string;
  duration: number;
  ease: string;
  tilt: number;
  reveal: { distance: number; duration: number };
  idle: { duration: number; lift: number; tilt: number };
};

/**
 * Một vật bay theo đường cong bậc hai from → via → to, chạy một lần khi
 * section chạm mốc `start`. Không ghim, không khoá cuộn, cuộn ngược không
 * phát lại. Toạ độ là phần của khung `[data-flight-stage]`; CSS đặt sẵn vật ở
 * điểm `to`, nên ở đây chỉ dời nó một khoảng (from − to) rồi thu về 0.
 *
 * Gọi bên trong gsap.context — tween và trigger được ctx.revert() dọn; hàm
 * trả về chỉ dọn những gì ngoài GSAP (listener resize).
 */
function flight(carrier: HTMLElement): () => void {
  const spec = JSON.parse(carrier.dataset.flight ?? "{}") as FlightSpec;
  const section = carrier.closest("section");
  const stage = carrier.closest<HTMLElement>("[data-flight-stage]") ?? section;
  const floater = carrier.querySelector<HTMLElement>("[data-flight-float]");
  const art = carrier.querySelector<HTMLImageElement>("img[data-flight-art]");
  if (!section || !stage) return () => {};

  const lines = gsap.utils.toArray<HTMLElement>("[data-reveal]", section);
  const { from, via, to } = spec;
  /** Tiến trình trên đường bay, đã qua easing */
  const state = { t: 0 };

  const place = () => {
    const t = state.t;
    const u = 1 - t;
    const x = u * u * from.x + 2 * u * t * via.x + t * t * to.x;
    const y = u * u * from.y + 2 * u * t * via.y + t * t * to.y;
    gsap.set(carrier, {
      x: (x - to.x) * stage.clientWidth,
      y: (y - to.y) * stage.clientHeight,
      rotation: -spec.tilt * Math.sin(Math.PI * t),
    });
  };
  place();
  // Đổi cỡ giữa chừng: tính lại theo khung mới, không phát lại từ đầu
  window.addEventListener("resize", place);

  const timeline = gsap.timeline({
    paused: true,
    onComplete: () => {
      if (!floater) return;
      gsap.to(floater, {
        y: -spec.idle.lift,
        rotation: -spec.idle.tilt,
        duration: spec.idle.duration / 2000,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
  });
  timeline.to(
    state,
    { t: 1, duration: spec.duration / 1000, ease: CustomEase.create("flight", spec.ease), onUpdate: place },
    0,
  );
  for (const node of lines) {
    timeline.fromTo(
      node,
      { opacity: 0, y: spec.reveal.distance },
      { opacity: 1, y: 0, duration: spec.reveal.duration / 1000, ease: "power1.out" },
      Number(node.dataset.revealDelay ?? 0) / 1000,
    );
  }

  ScrollTrigger.create({
    trigger: section,
    start: spec.start,
    once: true,
    // Đợi ảnh đèn giải mã xong, để đèn không hiện ra giữa đường bay
    onEnter: () => {
      const ready = art?.decode ? art.decode().catch(() => {}) : Promise.resolve();
      ready.then(() => timeline.play());
    },
  });

  return () => window.removeEventListener("resize", place);
}

type SkyLanternSpec = { travel: number; dx: number; amp: number; period: number; phase: number };

/**
 * Đèn của SkyBridge trôi lên xuyên đường nối theo tiến trình cuộn liên tục:
 * bắt đầu khi đường nối ở `start` khung nhìn, xong khi nó lên tới `end`.
 * Không ghim, không khoá cuộn; cuộn ngược thì đèn trôi về theo đúng đường cũ.
 * Khi dừng tay, mỗi đèn vẫn lơ lửng theo nhịp sin riêng.
 *
 * CSS đặt sẵn đèn ở điểm đầu, ở đây chỉ cộng độ dời bằng transform. Một vòng
 * requestAnimationFrame cho cả bốn đèn, chỉ chạy khi cặp section ở gần khung
 * nhìn và tab đang mở; tạm dừng xong chạy lại không cộng dồn thời gian.
 * Toạ độ đo từ layout thật (ResizeObserver), không giả định section cao 100vh.
 */
function skyBridge(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>("[data-sky-stage]");
  if (!stage) return () => {};
  const scroll = JSON.parse(root.dataset.skyBridge ?? "{}") as { start: number; end: number; smoothing: number };
  const lanterns = Array.from(root.querySelectorAll<HTMLElement>("[data-sky-lantern]")).map((el) => ({
    el,
    float: el.querySelector<HTMLElement>("[data-sky-float]"),
    spec: JSON.parse(el.dataset.skyLantern ?? "{}") as SkyLanternSpec,
  }));

  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  /** smoothstep: mềm hai đầu */
  const ease = (p: number) => p * p * (3 - 2 * p);

  let W = 0;
  let H = 0;
  let p = 0;
  let target = 0;
  let seconds = 0;
  let last = 0;
  let raf = 0;
  let dirty = true;
  let visible = false;

  const measure = () => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    dirty = true;
  };

  const readTarget = () => {
    const V = window.innerHeight;
    const seam = stage.getBoundingClientRect().top;
    target = ease(clamp((scroll.start * V - seam) / ((scroll.start - scroll.end) * V)));
    dirty = false;
  };

  const draw = () => {
    for (const { el, float, spec } of lanterns) {
      const a = (seconds * 2 * Math.PI) / spec.period + spec.phase;
      const x = spec.dx * p * W + Math.sin(a * 0.73) * spec.amp * 0.5;
      const y = -spec.travel * p * H + Math.sin(a) * spec.amp;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (float) float.style.transform = `rotate(${Math.sin(a) * 0.55}deg)`;
    }
  };

  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) {
      last = 0;
      return;
    }
    // Chặn bước thời gian lớn sau khi tab ngủ, để đèn không nhảy
    const dt = last ? Math.min(now - last, 48) : 16.67;
    last = now;
    seconds += dt / 1000;
    if (dirty) readTarget();
    p += (target - p) * (1 - Math.exp(-dt / scroll.smoothing));
    if (Math.abs(target - p) < 0.0001) p = target;
    draw();
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  };
  const onScroll = () => {
    dirty = true;
  };
  const onVisibility = () => (document.hidden ? pause() : wake());

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  const seen = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return pause();
      // Vào lại khung nhìn (vd. nhảy neo): đặt thẳng vào vị trí, không trôi từ xa
      measure();
      readTarget();
      p = target;
      wake();
    },
    { rootMargin: "200px 0px" },
  );
  seen.observe(root);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  measure();

  return () => {
    pause();
    resize.disconnect();
    seen.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    for (const { el, float } of lanterns) {
      el.style.transform = "";
      if (float) float.style.transform = "";
    }
  };
}
