import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Hệ nút kính mờ. Mọi biến thể là cùng một tấm kính (`.glass` trong
 * globals.css), chỉ khác độ nhuốm màu:
 *
 *   primary  kính trong — hành động thường (mở thiệp, sửa câu trả lời)
 *   outline  kính trong, nhẹ hơn — hành động phụ (bỏ qua video)
 *   accent   kính nhuốm màu nhấn — hành động chính của một màn (gửi RSVP)
 *   icon     kính tròn vừa một ngón tay (nút nhạc)
 *
 * Màu lấy từ tông của section đang bọc nút, nên cùng một nút đặt trên nền
 * đêm hay nền kem đều tự hợp.
 */
type Variant = "primary" | "outline" | "accent" | "icon";

const BASE =
  "glass inline-flex items-center justify-center gap-tight rounded-btn font-body text-eyebrow uppercase tracking-[var(--t-tracking-eyebrow)] disabled:opacity-55 disabled:pointer-events-none hover:[@media(hover:hover)]:-translate-y-px";

/* Vùng chạm luôn >= 2.75rem (min-h-tap) để ngón tay bấm không trượt. */
const WIDE = "min-h-tap min-w-full sm:min-w-[14rem] sm:w-auto px-block py-stack";

const VARIANT: Record<Variant, string> = {
  primary: WIDE,
  outline: `${WIDE} bg-transparent`,
  accent: `${WIDE} glass-accent`,
  icon: "size-tap min-w-tap",
};

type Common = { variant?: Variant; className?: string; children: ReactNode };

/** Nút bấm. Màu lấy từ tông của section đang bọc nó. */
export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${BASE} ${VARIANT[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/** Cùng hình dáng với Button nhưng là thẻ <a> — dùng cho link Maps, lịch. */
export function ButtonLink({
  variant = "outline",
  className = "",
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${BASE} ${VARIANT[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
