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
 *   [data-film]          video kín màn hình, mép nhoè dần nét khi cuộn tới
 *                        và nhoè lại khi cuộn qua; tự phát khi tới, rời khung thì dừng;
 *                        phát xong thì `[data-film]` nhận `is-ended` — dòng
 *                        chữ hiện lên (globals.css). Chạm để xem lại.
 *   [data-dissolve]      cảnh trôi theo cuộn (không ghim): --dissolve 0 → 1, CSS
 *                        chia pha ảnh tan → đèn bay → chữ hiện (globals.css)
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
      // Không tự phát: khách tự bấm play, xem xong vẫn hiện dòng chữ.
      const filmCleanups = Array.from(document.querySelectorAll<HTMLElement>("[data-film]"), (node) =>
        film(node, false),
      );
      // Cảnh tan vẫn theo cuộn (chỉ là mờ dần), CSS đã bỏ phần trôi và phóng
      const dissolves = Array.from(document.querySelectorAll<HTMLElement>("[data-dissolve]"), dissolve);
      return () => {
        filmCleanups.forEach((fn) => fn());
        dissolves.flat().forEach((tween) => tween.scrollTrigger?.kill());
      };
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

      for (const node of gsap.utils.toArray<HTMLElement>("[data-film]")) {
        cleanups.push(film(node, true));
      }

      for (const node of gsap.utils.toArray<HTMLElement>("[data-dissolve]")) dissolve(node);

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

/**
 * Cảnh tan (không ghim): lúc trượt vào, --enter làm mép trên ảnh tan vào
 * trời. Sau đó (đỉnh `.dissolve` chạm mép trên → đáy chạm mép dưới),
 * --dissolve chạy 0 → 1 theo cuộn. Mọi pha nằm ở CSS.
 */
function dissolve(root: HTMLElement) {
  // Trượt vào: mép trên ảnh tan dần nét lại cho tới khi khung chạm mép trên
  const enter = gsap.fromTo(
    root,
    { "--enter": 0 },
    {
      "--enter": 1,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true },
    },
  );
  const scrub = gsap.fromTo(
    root,
    { "--dissolve": 0 },
    {
      "--dissolve": 1,
      ease: "none",
      // Từ lúc ảnh kín màn hình tới lúc đáy khối chạm đáy màn — khi đó
      // "cảnh cuối" (70svh → 170svh của khối) vừa kín màn hình
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
    },
  );
  return [enter, scrub];
}

/**
 * Thước phim (video hoặc ảnh tĩnh): `autoplay` thì mép nhoè dần nét lại khi cuộn tới (--film-in),
 * nhoè mép khi cuộn qua (--film-out), video phát khi đã chiếm gần hết màn
 * hình và dừng khi cuộn khỏi; không thì hiện nút điều khiển cho khách tự phát. Phát xong
 * thì gắn `is-ended` để lớp phủ và dòng chữ hiện lên; chạm vào khung lúc đó
 * thì xem lại. Máy chặn tự phát (iPhone tiết kiệm pin) thì cũng hiện nút.
 */
function film(root: HTMLElement, autoplay: boolean): () => void {
  // Mép nhoè khi cuộn tới/cuộn qua — chạy cả cho khung ảnh tĩnh (không có video)
  if (autoplay) {
    // Cuộn tới: mép nhoè, đỉnh tan dần nét lại; chạm mép trên thì nét hẳn
    gsap.fromTo(
      root,
      { "--film-in": 0 },
      {
        "--film-in": 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true },
      },
    );
    // Cuộn qua: mép nhoè dần, đáy tan xuống section dưới
    gsap.fromTo(
      root,
      { "--film-out": 0 },
      {
        "--film-out": 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      },
    );
  }

  const video = root.querySelector<HTMLVideoElement>("[data-film-video]");
  if (!video) return () => {};

  const showControls = () => {
    video.controls = true;
    video.preload = "auto";
  };

  const play = () => {
    if (root.classList.contains("is-ended")) return;
    video.play().catch(showControls);
  };

  const onEnded = () => {
    video.controls = false;
    root.classList.add("is-ended");
  };

  const onReplay = () => {
    if (!root.classList.contains("is-ended")) return;
    root.classList.remove("is-ended");
    video.currentTime = 0;
    video.play().catch(showControls);
  };

  video.addEventListener("ended", onEnded);
  root.addEventListener("click", onReplay);

  let trigger: ScrollTrigger | null = null;
  if (autoplay) {
    trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 40%",
      end: "bottom 60%",
      onEnter: play,
      onEnterBack: play,
      onLeave: () => video.pause(),
      onLeaveBack: () => video.pause(),
    });
    // Tải trước khi khách còn cách một màn hình, để lúc tới nơi là phát ngay
    ScrollTrigger.create({
      trigger: video,
      start: "top bottom+=100%",
      once: true,
      onEnter: () => {
        video.preload = "auto";
      },
    });
  } else {
    showControls();
  }

  return () => {
    trigger?.kill();
    video.removeEventListener("ended", onEnded);
    root.removeEventListener("click", onReplay);
  };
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
