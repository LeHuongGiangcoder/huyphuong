/**
 * TỰ SINH — đừng sửa tay. Chạy `npm run assets` để dựng lại.
 *
 * Bản kê những gì đang có trong brand/. Nguồn thật nằm ở brand/, bản chép để
 * phục vụ nằm ở public/brand/. Gắn asset vào section ở `design` trong
 * content/client.ts; TypeScript sẽ bắt lỗi nếu gõ sai tên.
 */

export const assets = {
  /** Vân giấy / hoạ tiết lặp, trải kín nền section */
  textures: {},

  /** Ảnh nền full-bleed của một section */
  backgrounds: {
    "lantern-closeup": { src: "/brand/backgrounds/lantern-closeup.jpg", width: 941, height: 1672 },
    "sky-lanterns-dusk": { src: "/brand/backgrounds/sky-lanterns-dusk.jpg", width: 941, height: 1672 },
    "sky-lanterns-violet": { src: "/brand/backgrounds/sky-lanterns-violet.jpg", width: 941, height: 1672 },
    "sky-night-clouds": { src: "/brand/backgrounds/sky-night-clouds.jpg", width: 941, height: 1672 },
  },

  /** Hoạ tiết rời (hoa, ruy băng, con dấu) — nền trong suốt */
  elements: {
    "bouquet-line": { src: "/brand/elements/bouquet-line.png", width: 600, height: 690 },
    "lantern-glow": { src: "/brand/elements/lantern-glow.png", width: 600, height: 590 },
    "lanterns-line": { src: "/brand/elements/lanterns-line.png", width: 700, height: 696 },
    "rings-line": { src: "/brand/elements/rings-line.png", width: 600, height: 570 },
    "temple-line": { src: "/brand/elements/temple-line.png", width: 1400, height: 582 },
  },

  /** Dải ngăn giữa hai section, lặp theo chiều ngang */
  dividers: {},
} as const;

export type TextureName = keyof typeof assets.textures;
export type BackgroundName = keyof typeof assets.backgrounds;
export type ElementName = keyof typeof assets.elements;
export type DividerName = keyof typeof assets.dividers;
