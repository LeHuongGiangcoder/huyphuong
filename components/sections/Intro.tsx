"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useExperience } from "@/components/experience/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Heading";
import { design, intro, lanternScene as S } from "@/content/client";
import { ease, elapsedSince, hold, pausedSoFar, REDUCED_SPEED, release } from "@/lib/lanternClock";

type VideoStage = "idle" | "showing" | "leaving" | "gone";

/**
 * Màn mở thiệp "thắp đèn" — lớp trước của cảnh đèn trời Chiang Mai.
 *
 * Lớp này chỉ có màn đêm, một chiếc đèn lớn chưa thắp và nút bấm. Bầu trời,
 * chùa và đèn trời nằm ở hero ngay bên dưới (LanternSky), nên khi màn đêm tan
 * đi thì cảnh nối liền, không có cú cắt nào.
 *
 * Chạm nút: bật nhạc, giấy đèn ấm dần, đèn bay lên và nhỏ lại. Phần còn lại
 * (camera tiến về tháp, vòm sáng) do LanternSky vẽ; tới mốc `hero` thì tên
 * hiện ra, tới `complete` thì màn này tự gỡ và trang mở khoá cuộn.
 *
 * Nếu có `interlude`, đúng lúc đèn lớn bay khỏi màn hình thì video của cặp đôi
 * hiện dần lên phủ cả cảnh; timeline đứng yên trong lúc video phát (đèn trời
 * vẫn trôi phía sau), phát gần hết thì video tan đi và cảnh chạy tiếp.
 */
export function Intro() {
  const { open, openedAt, reveal, settle } = useExperience();
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [lifting, setLifting] = useState(false);

  const launchRef = useRef<HTMLDivElement>(null);
  const offRef = useRef<HTMLImageElement>(null);
  const onRef = useRef<HTMLImageElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientRef = useRef<HTMLVideoElement>(null);
  const [video, setVideo] = useState<VideoStage>(S.interlude ? "idle" : "gone");
  const videoStage = useRef<VideoStage>(video);

  /** Video tan đi, timeline chạy tiếp ngay để camera bắt đầu trong lúc tan. */
  const leaveVideo = useCallback(() => {
    if (videoStage.current !== "showing") return;
    videoStage.current = "leaving";
    setVideo("leaving");
    release();
    window.setTimeout(() => {
      videoStage.current = "gone";
      setVideo("gone");
    }, S.interlude?.fade ?? 0);
  }, []);

  // Chờ đủ ảnh rồi mới bật nút, để không bấm vào một cảnh còn trống
  useEffect(() => {
    let alive = true;
    const srcs = Object.values(S.assets);
    Promise.all(
      srcs.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (openedAt === null) return;
    const T = S.timeline;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pausedAtOpen = pausedSoFar();
    let frame = 0;
    let revealed = false;

    const tick = (now: number) => {
      const real = elapsedSince(openedAt, pausedAtOpen, now);
      const t = reduced ? real * REDUCED_SPEED : real;

      const warm = ease((t - 150) / T.ignite);
      if (onRef.current) onRef.current.style.opacity = String(warm);
      if (offRef.current) offRef.current.style.opacity = String(1 - warm);
      if (haloRef.current) haloRef.current.style.opacity = String(warm * 0.85);

      const flight = ease((t - T.release) / T.flightDuration);
      const launch = launchRef.current;
      if (launch) {
        const rise = flight * window.innerHeight * 0.95;
        /* Không ghi translateX(-50%) ở đây: phần căn giữa đã nằm ở thuộc tính
           `translate` của class -translate-x-1/2, ghi thêm là lệch hai lần. */
        launch.style.transform = `translate(${flight * 35}px, ${-rise}px) scale(${1 - flight * 0.55}) rotate(${flight * 7}deg)`;
        launch.style.opacity = String(1 - ease((flight - 0.78) / 0.22));
      }

      if (t >= T.reveal) setLifting(true);

      const clip = S.interlude;
      if (clip && t >= clip.at && videoStage.current === "idle") {
        videoStage.current = "showing";
        hold(now);
        setVideo("showing");
        const main = videoRef.current;
        const ambient = ambientRef.current;
        if (main) {
          main.currentTime = 0;
          // Video không chạy được (thiếu file, máy chặn) thì bỏ qua, không kẹt ở đây
          main.play().catch(leaveVideo);
          ambient?.play().catch(() => {});
        } else {
          leaveVideo();
        }
      }

      if (t >= T.hero && !revealed) {
        revealed = true;
        reveal();
      }
      if (t >= T.complete) {
        settle();
        setDone(true);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [openedAt, reveal, settle, leaveVideo]);

  /*
    Gợi ý cuộn: thiệp mở xong thì trang tự trôi xuống một chút (`scrollHint`),
    để khách biết bên dưới còn nội dung. Tính từ lúc `done` (= mốc complete)
    nên mọi lần timeline đứng chờ đã được trừ sẵn. Khách tự cuộn hoặc chạm
    màn hình trước thì thôi, không giành tay.
  */
  useEffect(() => {
    const hint = S.scrollHint;
    if (!done || !hint) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let cancelled = false;
    const stop = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const name of events) window.addEventListener(name, stop, { passive: true, once: true });

    const timer = window.setTimeout(() => {
      if (cancelled || window.scrollY > 4) return;
      const from = window.scrollY;
      const to = from + window.innerHeight * hint.distance;
      const start = performance.now();
      const duration = 1400;
      const step = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - start) / duration);
        // "instant": html đặt scroll-behavior: smooth, để mặc định thì mỗi khung lại tự trượt
        window.scrollTo({ top: from + (to - from) * ease(p), behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, Math.max(0, hint.at - S.timeline.complete));

    return () => {
      window.clearTimeout(timer);
      stop();
      for (const name of events) window.removeEventListener(name, stop);
    };
  }, [done]);

  // Tải video ngay khi khách chạm nút — còn ~8 giây trước khi cần tới nó
  useEffect(() => {
    if (openedAt === null) return;
    videoRef.current?.load();
    ambientRef.current?.load();
  }, [openedAt]);

  // Tan trước khi hết hẳn, để không đứng hình ở khung cuối
  const onTimeUpdate = () => {
    const main = videoRef.current;
    const fade = (S.interlude?.fade ?? 0) / 1000;
    if (main && main.duration && main.currentTime >= main.duration - fade) leaveVideo();
  };

  if (done) return null;

  const started = openedAt !== null;
  const spec = design.intro;

  return (
    <div
      data-tone={spec.tone}
      role="dialog"
      aria-modal="true"
      aria-label={intro.note}
      className={`fixed inset-0 z-40 overflow-hidden text-tone-fg ${started ? "pointer-events-none" : ""}`}
    >
      {/* Màn đêm phủ trên bầu trời của hero — tan dần khi đèn sáng */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-night-veil transition-opacity duration-[4000ms] ${
          lifting ? "opacity-0" : "opacity-90"
        }`}
      />

      <Eyebrow
        className={`absolute inset-x-gutter top-[15%] text-center text-tone-muted transition-opacity duration-500 short:top-[6%] ${
          started ? "opacity-0" : ""
        }`}
      >
        {intro.eyebrow}
      </Eyebrow>

      <div
        ref={launchRef}
        aria-hidden
        className="absolute left-1/2 top-[25%] aspect-[3/4] w-[68%] max-w-[36svh] origin-[50%_78%] -translate-x-1/2 will-change-transform short:top-[14%]"
      >
        <div ref={haloRef} className="lantern-halo absolute -inset-[20%] opacity-0" />
        <div className="animate-lantern-sway absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- sprite có alpha, cần đúng khung 600×800 */}
          <img
            ref={offRef}
            src={S.assets.off}
            alt=""
            className="absolute inset-0 size-full object-contain brightness-[.48] saturate-[.62]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={onRef} src={S.assets.on} alt="" className="absolute inset-0 size-full object-contain opacity-0" />
        </div>
      </div>

      <div
        className={`absolute inset-x-gutter top-[76%] flex flex-col items-center gap-stack transition-opacity duration-500 short:top-[72%] ${
          started ? "opacity-0" : ""
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <Button
          variant="primary"
          onClick={() => open({ staged: true })}
          disabled={!ready || started}
        >
          {ready ? intro.cta : intro.loading}
        </Button>
        <p className="type-note short:hidden">{intro.note}</p>
      </div>

      {S.interlude && video !== "gone" ? (
        <div
          className={`absolute inset-0 bg-night transition-opacity ease-glow ${
            /* Lúc chưa phát / đang tan, lớp này trong suốt nhưng vẫn phủ kín màn —
               phải cho chạm xuyên qua, không thì nó nuốt mất nút "Thắp sáng" */
            video === "showing" ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
          style={{ transitionDuration: `${S.interlude.fade}ms` }}
        >
          {/* Điện thoại cầm dọc: video ngang nằm giữa, quanh nó là chính video đó nhoè đi */}
          <video
            ref={ambientRef}
            src={S.interlude.ambient}
            aria-hidden
            muted
            playsInline
            preload="none"
            className="absolute inset-0 size-full scale-110 object-cover blur-2xl brightness-50 landscape:hidden"
          />
          <video
            ref={videoRef}
            src={S.interlude.src}
            poster={S.interlude.poster}
            muted
            playsInline
            preload="metadata"
            onTimeUpdate={onTimeUpdate}
            onEnded={leaveVideo}
            onError={leaveVideo}
            className="fade-y-portrait absolute inset-0 size-full object-contain landscape:object-cover"
          />
          <Button
            variant="outline"
            onClick={leaveVideo}
            className="absolute bottom-[calc(var(--t-space-block)+env(safe-area-inset-bottom))] left-1/2 min-w-0! -translate-x-1/2"
          >
            {intro.skipVideo}
          </Button>
        </div>
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {started ? "Đang thắp đèn và mở thiệp." : ""}
      </p>
    </div>
  );
}
