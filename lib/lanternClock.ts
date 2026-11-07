/**
 * Đồng hồ chung của cảnh đèn trời (Intro + Hero).
 *
 * Hai component vẽ hai lớp khác nhau của cùng một cảnh, nên chúng phải đọc
 * cùng một mốc thời gian: `openedAt` từ ExperienceProvider, trừ đi khoảng thời
 * gian tab bị ẩn (rAF dừng khi ẩn, quay lại thì chạy tiếp từ đúng mốc cũ) và
 * khoảng "giữ" — lúc video chen giữa intro và hero đang phát, timeline đứng
 * yên để phát xong thì cảnh chạy tiếp đúng chỗ dừng.
 */

let hiddenSince: number | null = null;
let pausedTotal = 0;
let listening = false;
let holdSince: number | null = null;

/** Dừng timeline của cảnh (đèn trời vẫn trôi, chỉ các mốc đứng yên). */
export function hold(now = performance.now()) {
  if (holdSince === null) holdSince = now;
}

/** Cho timeline chạy tiếp từ đúng chỗ đã dừng. */
export function release(now = performance.now()) {
  if (holdSince === null) return;
  pausedTotal += now - holdSince;
  holdSince = null;
}

function listen() {
  if (listening || typeof document === "undefined") return;
  listening = true;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      hiddenSince = performance.now();
    } else if (hiddenSince !== null) {
      // Đang giữ thì khoảng ẩn đã nằm trong khoảng giữ — không trừ hai lần
      if (holdSince === null) pausedTotal += performance.now() - hiddenSince;
      hiddenSince = null;
    }
  });
}

/** Rút timeline xuống ~1/8 khi khách bật giảm chuyển động. */
export const REDUCED_SPEED = 8;

/** Số ms thật đã trôi kể từ `openedAt`, không tính lúc tab ẩn. */
export function elapsedSince(openedAt: number, pausedAtOpen: number, now = performance.now()) {
  listen();
  const holding = holdSince === null ? 0 : now - holdSince;
  return now - openedAt - (pausedTotal - pausedAtOpen) - holding;
}

/** Tổng thời gian đã tạm dừng tới giờ — chụp lại ngay lúc mở thiệp. */
export function pausedSoFar() {
  listen();
  return pausedTotal;
}

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** smoothstep — vào ra mềm, không giật ở hai đầu */
export const ease = (n: number) => {
  const x = clamp(n);
  return x * x * (3 - 2 * x);
};
