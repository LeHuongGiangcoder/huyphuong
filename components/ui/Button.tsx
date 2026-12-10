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
  "glass type-label inline-flex items-center justify-center gap-tight rounded-btn disabled:opacity-55 disabled:pointer-events-none hover:[@media(hover:hover)]:-translate-y-px";

/*
  Vùng chạm luôn >= 2.75rem (min-h-tap) để ngón tay bấm không trượt.
  Bề rộng tối thiểu là token `sizes.btn` ở mọi màn — nút không kéo kín bề
  ngang điện thoại, và các nút đứng cạnh nhau vẫn bằng nhau. `max-w-full`
  giữ nút gọn trong khung trên máy hẹp nhất.
*/
const WIDE = "min-h-tap min-w-btn max-w-full px-block py-stack";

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
