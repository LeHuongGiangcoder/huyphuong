import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { viClass } from "@/lib/typography";

import { Reveal } from "./Reveal";

/*
  Lớp chữ của cả site. Mỗi component ứng với một vai trò trong "Hệ chữ" ở
  app/globals.css (type-title, type-lead…), nên section chỉ chọn vai trò —
  font, cỡ, màu, in hoa nhỏ đều đã quyết ở đó và ở content/theme.ts.

  Mọi component nhận thêm attribute thường (data-reveal, data-hero, aria-*)
  và chuyển xuống thẻ thật, nên section không phải bọc thêm một lớp <div> chỉ
  để gắn attribute cho GSAP.
*/

type Level = "display" | "h1" | "h2" | "h3" | "h4";

/** Vai trò của tiêu đề — mặc định suy ra từ level. */
type Variant = "title" | "heading" | "numeral" | "names";

const DEFAULT_VARIANT: Record<Level, Variant> = {
  display: "names",
  h1: "title",
  h2: "title",
  h3: "heading",
  h4: "heading",
};

const VARIANT_CLASS: Record<Variant, string> = {
  title: "type-title",
  heading: "type-heading",
  numeral: "type-numeral",
  names: "type-names",
};

const LEVEL_TAG: Record<Level, ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
};

type TextProps = HTMLAttributes<HTMLElement> & { className?: string; children: ReactNode };

/**
 * Tiêu đề. Chữ có dấu tiếng Việt tự chuyển sang Old Standard (`type-vi`),
 * vì font tiêu đề Bentham không có các chữ đó.
 */
export function Heading({
  level = "h2",
  variant,
  as,
  className = "",
  children,
  ...rest
}: TextProps & { level?: Level; variant?: Variant; as?: ElementType }) {
  const Tag = as ?? LEVEL_TAG[level];
  const role = VARIANT_CLASS[variant ?? DEFAULT_VARIANT[level]];
  // h4 dùng cùng vai trò với h3 nhưng một bậc chữ nhỏ hơn
  const size = level === "h4" ? "text-h4" : "";
  return (
    <Tag className={`${role} ${size} ${viClass(children)} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Dòng phụ in hoa nhỏ, đứng ngay dưới tiêu đề — "a day to remember". */
export function Subtitle({ className = "", children, ...rest }: TextProps) {
  return (
    <p className={`type-subtitle ${viClass(children)} ${className}`} {...rest}>
      {children}
    </p>
  );
}

/** Nhãn nhỏ in hoa. */
export function Eyebrow({
  as: Tag = "p",
  className = "",
  children,
  ...rest
}: TextProps & { as?: ElementType }) {
  return (
    <Tag className={`type-kicker ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Câu nghiêng dẫn chuyện. */
export function Lead({ className = "", children, ...rest }: TextProps) {
  return (
    <p className={`type-lead ${className}`} {...rest}>
      {children}
    </p>
  );
}

/** Ghi chú nhỏ: địa chỉ, hạn trả lời. */
export function Caption({ className = "", children, ...rest }: TextProps) {
  return (
    <p className={`type-note ${className}`} {...rest}>
      {children}
    </p>
  );
}

/** Chữ viết tay — dành cho lời ký và một hai câu nhấn. */
export function Script({ className = "", children, ...rest }: TextProps) {
  return (
    <p className={`type-script ${className}`} {...rest}>
      {children}
    </p>
  );
}

/**
 * Đầu section: nhãn + tiêu đề + dòng phụ + câu dẫn, căn giữa, cách khối dưới
 * một `block`. Mọi section dùng chung khối này nên khoảng cách luôn khớp nhau.
 */
export function SectionHead({
  eyebrow,
  title,
  titleId,
  subtitle,
  intro,
  className = "",
  titleClassName = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  titleId?: string;
  subtitle?: string;
  intro?: string;
  className?: string;
  /** Thêm class cho riêng tiêu đề — ví dụ `type-italic` cho tiêu đề RSVP. */
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className={`mb-block flex flex-col items-center gap-tight text-center ${className}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading level="h2" id={titleId} className={titleClassName}>
        {title}
      </Heading>
      {subtitle ? <Subtitle>{subtitle}</Subtitle> : null}
      {intro ? <Lead className="max-w-prose">{intro}</Lead> : null}
      {children}
    </Reveal>
  );
}
