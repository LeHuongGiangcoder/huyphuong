import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { meta } from "@/content/client";
import { pageTone, themeCssVars, tones } from "@/content/theme";
import "./globals.css";

/*
  Hai họ chữ của khách, nằm ở public/font. Vai trò từng họ ở content/theme.ts
  (`fonts`, `typeScale`), cách chúng ghép thành vai trò ở "Hệ chữ" trong
  globals.css.

  Old Standard khai cả italic thật: italic giả do trình duyệt kéo nghiêng làm
  méo dấu (dấu huyền trong "và" biến thành dấu móc). Pinyon là chữ viết tay,
  vốn đã nghiêng — không bao giờ đặt italic lên nó.
*/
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

export const metadata: Metadata = {
  metadataBase: new URL(meta.siteUrl),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    locale: meta.locale,
    images: [{ url: meta.ogImage, width: 1200, height: 630, alt: meta.ogImageAlt }],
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
      className={`${body.variable} ${script.variable}`}
    >
      <head>
        {/* Token của content/theme.ts, in ra dưới dạng CSS variable */}
        <style>{themeCssVars()}</style>
        {/* JS tắt thì không ai làm chúng hiện — trả lại opacity ngay */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important}.dissolve{--dissolve:1}.dissolve-photo{opacity:1 !important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
