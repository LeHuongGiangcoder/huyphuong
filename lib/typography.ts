import { Children, isValidElement, type ReactNode } from "react";

/**
 * Bentham (font tiêu đề) không có dấu tiếng Việt: thiếu ơ ư Ơ Ư và toàn bộ
 * dải ạ…ỹ (U+1EA0–1EF9). Gặp mấy chữ đó trình duyệt sẽ lấy font khác cho
 * riêng chữ ấy — một từ hai kiểu nét. Nên tiêu đề nào có dấu thì đổi hẳn cả
 * dòng sang Old Standard TT.
 *
 * â ă ê ô đ Bentham có đủ, nhưng hầu như không từ tiếng Việt nào chỉ dùng
 * mấy chữ đó, nên chỉ cần dò đúng những chữ Bentham thiếu.
 */
const MISSING_IN_DISPLAY = /[ƠơƯừ-ͯẠ-ỹ]/;

/** Gom chữ thô trong một cây ReactNode, đủ để dò dấu. */
export function textOf(node: ReactNode): string {
  let out = "";
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") out += child;
    else if (isValidElement<{ children?: ReactNode }>(child)) out += textOf(child.props.children);
  });
  return out;
}

/** "type-vi" khi chữ cần font có dấu, "" khi Bentham hiển thị được. */
export function viClass(node: ReactNode): string {
  return MISSING_IN_DISPLAY.test(textOf(node).normalize("NFC")) ? "type-vi" : "";
}
