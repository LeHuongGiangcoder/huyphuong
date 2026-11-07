import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";

import { meta } from "@/content/client";
import { pageTone, themeCssVars, tones } from "@/content/theme";
import "./globals.css";

/*
  Bộ font của khách, nằm ở public/font. Vai trò từng font ở content/theme.ts
  (`fonts`), và cách chúng ghép thành tiêu đề ở "Hệ chữ" trong globals.css.

  Bentham KHÔNG có dấu tiếng Việt (thiếu ơ ư và cả dải ạ…ỹ), nên nó chỉ dùng
  cho tiêu đề chữ Latin. Tiêu đề có dấu tự chuyển sang Old Standard TT — xem
  `typeFor()` trong lib/typography.ts. Old Standard và Pinyon Script đủ dấu.

  Old Standard khai cả italic thật: italic giả do trình duyệt kéo nghiêng làm
  méo dấu (dấu huyền trong "và" biến thành dấu móc).
*/
const display = localFont({
  variable: "--ff-display",
  src: "../public/font/Bentham-Regular.ttf",
  weight: "400",
  display: "swap",
});

const body = localFont({
  variable: "--ff-body",
  src: [
    { path: "../public/font/OldStandardTT-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/font/OldStandardTT-Italic.ttf", weight: "400", style: "italic" },
  ],
  display: "swap",
});

const script = localFont({
  variable: "--ff-script",
  src: "../public/font/PinyonScript-Regular.ttf",
  weight: "400",
  display: "swap",
});

/*
  Font tên cô dâu chú rể: Playfair Display — serif tương phản cao (nét đứng
  dày, nét ngang mảnh như chỉ), italic có đuôi bay. Gần nhất với nhóm
  "Serif Aesthetic" mà vẫn có đủ subset vietnamese, nên tên có dấu không vỡ.
*/
const names = Playfair_Display({
  variable: "--ff-names",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(meta.siteUrl),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    locale: meta.locale,
    images: [{ url: meta.ogImage }],
  },
  twitter: { card: "summary_large_image", images: [meta.ogImage] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* Cho layout chạm tới sát tai thỏ — đó là điều làm env(safe-area-inset-*)
     trong globals.css có tác dụng. */
  viewportFit: "cover",
  themeColor: tones[pageTone].bg,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={meta.lang}
      /* Extension trình duyệt (Liner, BE…) hay tự chèn attribute vào <html>/<body>
         trước khi React nhận trang — không phải lỗi của site, đừng báo đỏ. */
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${script.variable} ${names.variable}`}
    >
      <head>
        {/* Token của content/theme.ts, in ra dưới dạng CSS variable */}
        <style>{themeCssVars()}</style>
        {/* JS tắt thì không ai làm chúng hiện — trả lại opacity ngay */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
