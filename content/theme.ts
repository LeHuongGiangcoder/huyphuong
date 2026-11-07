/**
 * HỆ THỐNG THIẾT KẾ — nguồn duy nhất cho màu, chữ và khoảng cách.
 *
 * Mọi giá trị ở đây được layout.tsx in ra thành CSS variable trên :root, và
 * app/globals.css map chúng vào utility của Tailwind (`bg-cream`, `py-section`,
 * `text-h2`…). Nghĩa là:
 *
 *   • Đổi màu / font / nhịp khoảng cách của cả site → sửa DUY NHẤT file này.
 *   • Component KHÔNG được viết số padding/margin cứng. Luôn dùng utility đã
 *     map sẵn: px-gutter, py-section, gap-block, gap-stack, gap-tight.
 *
 * Khoảng cách viết theo mobile-first: số đầu trong clamp() là giá trị trên
 * điện thoại, số cuối là trên desktop, ở giữa là nhịp giãn theo chiều rộng.
 * Breakpoint dùng chung (khớp mặc định Tailwind):
 *   sm 40rem/640px · md 48rem/768px · lg 64rem/1024px · xl 80rem/1280px
 * Thêm biến thể `short:` cho máy nằm ngang (max-height 32rem).
 */

/* ---------------------------------------------------------------- PALETTE */

export const palette = {
  /** Nền chính của trang và của các section sáng */
  cream: "#fbf7f0",
  creamDeep: "#f1e7d6",
  /** Nền của các section tối */
  forest: "#1d3a2b",
  forestDeep: "#132619",
  forestSoft: "#3c6049",
  /** Chữ trên nền sáng */
  ink: "#33302a",
  inkSoft: "#6b6559",
  /** Nhấn: dùng cho eyebrow, gạch chân, viền nút */
  gold: "#b99a5b",
  goldSoft: "#e2d2ae",
  /** Nền thẻ, khung ảnh */
  surface: "#ffffff",
  line: "#d9cfbd",
  /** Chiang Mai: trời đêm chàm tím, chữ ivory, ánh đèn amber */
  night: "#1c1727",
  nightVeil: "#0d0a16",
  /** Đáy trời tím ấm — nơi các section có `wash` chuyển màu về */
  plum: "#3b2b45",
  ivory: "#f2e6d2",
  /** Ánh lửa của đèn — dùng cho quầng sáng, vòm sáng */
  amber: "#f7bb69",
  /** Vàng mật ong của tiêu đề trong bộ thiết kế */
  honey: "#dd9a3e",
  ember: "#e89455",
  mauve: "#c9b8bd",
} as const;

/**
 * Bảng màu theo "tông" của section. SectionWrapper nhận `tone` và đặt
 * --section-bg / --section-fg / --section-accent, nên nút, gạch, input bên
 * trong tự đổi màu theo section mà không cần truyền prop.
 */
export const tones = {
  light: {
    bg: palette.cream,
    fg: palette.ink,
    muted: palette.inkSoft,
    accent: palette.gold,
    line: palette.line,
    contrast: palette.forest,
  },
  paper: {
    bg: palette.creamDeep,
    fg: palette.ink,
    muted: palette.inkSoft,
    accent: palette.gold,
    line: palette.line,
    contrast: palette.forest,
  },
  dark: {
    bg: palette.forest,
    fg: palette.cream,
    muted: palette.goldSoft,
    accent: palette.goldSoft,
    line: "rgba(251, 247, 240, 0.28)",
    contrast: palette.cream,
  },
  /** Trời đêm lễ hội đèn — màn mở thiệp và hero */
  night: {
    bg: palette.night,
    fg: palette.ivory,
    muted: palette.mauve,
    accent: palette.honey,
    line: "rgba(242, 230, 210, 0.32)",
    contrast: palette.ivory,
  },
} as const;

export type Tone = keyof typeof tones;

/**
 * Tông của chính trang — màu nền html/body, màu thanh trình duyệt, và màu lộ
 * ra khi khách kéo quá mép trang. Site tối thì đặt tông tối, kẻo cuộn quá đầu
 * trang lại loé một dải kem.
 */
export const pageTone: Tone = "night";

/* ------------------------------------------------------------- TYPOGRAPHY */

/**
 * Ba họ chữ. Giá trị là CSS variable do next/font sinh ra trong layout.tsx
 * (--ff-display / --ff-body / --ff-script) — đổi font thì sửa cả hai nơi.
 *
 * Lưu ý tiếng Việt: chỉ chọn font có subset "vietnamese" trên Google Fonts.
 * Font script mua ngoài thường thiếu dấu (ơ, ư, đ, dấu chồng) nên không dùng
 * làm font mặc định cho chữ có dấu.
 */
export const fonts = {
  /** Tiêu đề chữ Latin — Bentham. Không có dấu tiếng Việt. */
  display: 'var(--ff-display), var(--ff-body), Georgia, "Times New Roman", serif',
  /** Thân bài, tiêu đề có dấu, form — Old Standard TT, có italic thật. */
  body: 'var(--ff-body), Georgia, "Times New Roman", serif',
  script: 'var(--ff-script), "Apple Chancery", cursive',
  /** Tên cô dâu chú rể: serif tương phản cao, kiểu "Serif Aesthetic" */
  names: 'var(--ff-names), "Didot", "Bodoni 72", Georgia, serif',
} as const;

/** Thang chữ. Không được dùng size nào ngoài danh sách này. */
export const typeScale = {
  display: { size: "clamp(3rem, 12vw, 7rem)", line: "0.92", tracking: "-0.015em" },
  h1: { size: "clamp(2.75rem, 12vw, 4.75rem)", line: "1", tracking: "-0.01em" },
  /** Tiêu đề section — Bentham in hoa nhỏ, cần to hơn serif thường mới đủ dáng */
  h2: { size: "clamp(2.125rem, 9vw, 3.25rem)", line: "1.08", tracking: "0.01em" },
  /**
   * Tiêu đề section — MỘT bậc duy nhất cho mọi section. In hoa toàn bộ, giãn
   * chữ, nên chữ nào cũng cao bằng nhau; cỡ vừa đủ để tiêu đề dài nhất
   * ("Chương trình tiệc cưới") gọn trong hai dòng trên điện thoại.
   */
  title: { size: "clamp(1.5rem, 6.4vw, 2.25rem)", line: "1.3", tracking: "0.1em" },
  h3: { size: "clamp(1.375rem, 3.2vw, 2rem)", line: "1.18", tracking: "0em" },
  h4: { size: "clamp(1.125rem, 2.2vw, 1.375rem)", line: "1.3", tracking: "0em" },
  /* Old Standard có x-height thấp — các bậc thân bài nhích lên một chút so
     với sans để đọc trên điện thoại vẫn thoải mái. */
  lead: { size: "clamp(1.125rem, 1.6vw, 1.25rem)", line: "1.6", tracking: "0.005em" },
  body: { size: "1.0625rem", line: "1.65", tracking: "0em" },
  small: { size: "0.9375rem", line: "1.55", tracking: "0em" },
  /** Dòng chữ nhỏ in hoa trên tiêu đề section */
  eyebrow: { size: "0.8125rem", line: "1.25", tracking: "0.18em" },
} as const;

export const weights = {
  body: "400",
  /* Old Standard chỉ có một độ đậm — khai 400 để trình duyệt không tự bôi đậm giả */
  bodyMedium: "400",
  bodyBold: "400",
  display: "400",
} as const;

/* ---------------------------------------------------------------- SPACING */

/**
 * Nhịp dọc của trang. Chỉ có năm bậc — mọi khoảng cách trong site phải rơi
 * vào một trong năm bậc này.
 *
 *   gutter  lề ngang của container (đã cộng safe-area cho máy có tai thỏ)
 *   section khoảng cách trên/dưới của một section
 *   block   khoảng cách giữa hai khối lớn trong cùng section
 *   stack   khoảng cách giữa các phần tử trong một khối
 *   tight   khoảng cách giữa các dòng chữ đi liền nhau
 */
export const spacing = {
  gutter: "clamp(1.25rem, 5vw, 3rem)",
  section: "clamp(3.5rem, 9vw, 8rem)",
  block: "clamp(2rem, 5vw, 4rem)",
  stack: "1.25rem",
  tight: "0.625rem",
} as const;

export const sizes = {
  /** Vùng chạm tối thiểu — WCAG 2.5.8 / iOS HIG */
  tap: "2.75rem",
  /** Nút dùng chung một bề rộng để không so le khi đứng cạnh nhau */
  btn: "14rem",
  containerSite: "72rem",
  containerProse: "40rem",
} as const;

export const radius = {
  paper: "2px",
  card: "8px",
  btn: "999px",
} as const;

export const shadow = {
  paper: "0 10px 28px -14px rgb(51 48 42 / 0.3)",
  lift: "0 22px 50px -22px rgb(51 48 42 / 0.45)",
  /**
   * Kính mờ: một vệt sáng mảnh ở mép trên (ánh đèn hắt lên mặt kính) và bóng
   * toả rộng bên dưới — cùng công thức mềm: blur lớn, spread âm, alpha thấp.
   */
  glass: "inset 0 1px 0 0 rgb(255 255 255 / 0.16), 0 14px 32px -16px rgb(0 0 0 / 0.45)",
} as const;

/** Độ nhoè của nền phía sau lớp kính. */
export const glass = {
  blur: "14px",
} as const;

/* ----------------------------------------------------------------- MOTION */

export const motion = {
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  durationFast: "200ms",
  durationBase: "420ms",
  durationSlow: "900ms",
  /** GSAP đọc hai số này trong components/ui/Motion.tsx */
  revealDistance: 28,
  revealStagger: 0.12,
} as const;

/* -------------------------------------------------- CSS VARIABLE EXPORTER */

/**
 * Dựng khối `:root { … }` từ các token ở trên. layout.tsx chèn chuỗi này vào
 * một thẻ <style>, nên không cần build step và không cần sửa CSS khi đổi theme.
 */
export function themeCssVars(): string {
  const lines: string[] = [];
  const push = (name: string, value: string) => lines.push(`  --t-${name}: ${value};`);

  for (const [key, value] of Object.entries(palette)) {
    push(`color-${kebab(key)}`, value);
  }

  push("font-display", fonts.display);
  push("font-body", fonts.body);
  push("font-script", fonts.script);
  push("font-names", fonts.names);

  for (const [key, step] of Object.entries(typeScale)) {
    push(`text-${kebab(key)}`, step.size);
    push(`leading-${kebab(key)}`, step.line);
    push(`tracking-${kebab(key)}`, step.tracking);
  }

  for (const [key, value] of Object.entries(weights)) {
    push(`weight-${kebab(key)}`, value);
  }

  for (const [key, value] of Object.entries(spacing)) {
    push(`space-${kebab(key)}`, value);
  }

  for (const [key, value] of Object.entries(sizes)) {
    push(`size-${kebab(key)}`, value);
  }

  for (const [key, value] of Object.entries(radius)) {
    push(`radius-${kebab(key)}`, value);
  }

  for (const [key, value] of Object.entries(shadow)) {
    push(`shadow-${kebab(key)}`, value);
  }

  push("glass-blur", glass.blur);

  push("ease", motion.ease);
  push("duration-fast", motion.durationFast);
  push("duration-base", motion.durationBase);
  push("duration-slow", motion.durationSlow);

  /* Tông mặc định của trang, trước khi section nào đặt tông của nó. */
  const base = tones[pageTone];
  push("section-bg", base.bg);
  push("section-fg", base.fg);
  push("section-muted", base.muted);
  push("section-accent", base.accent);
  push("section-line", base.line);
  push("section-contrast", base.contrast);
  push("page-bg", tones[pageTone].bg);
  push("page-fg", tones[pageTone].fg);

  const toneBlocks = Object.entries(tones)
    .map(([name, tone]) =>
      [
        `[data-tone="${name}"] {`,
        `  --t-section-bg: ${tone.bg};`,
        `  --t-section-fg: ${tone.fg};`,
        `  --t-section-muted: ${tone.muted};`,
        `  --t-section-accent: ${tone.accent};`,
        `  --t-section-line: ${tone.line};`,
        `  --t-section-contrast: ${tone.contrast};`,
        `}`,
      ].join("\n"),
    )
    .join("\n");

  return `:root {\n${lines.join("\n")}\n}\n${toneBlocks}`;
}

function kebab(value: string): string {
  return value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}
