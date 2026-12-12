import Image from "next/image";

import { Eyebrow, Heading, Lead, Script } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { couple, thankYou } from "@/content/client";

/**
 * Màn cuối: lời cảm ơn giữa bầu trời đèn bay chậm và mây trôi. Nền là cảnh
 * động `romanticSky` (đặt ở `design.thankYou.scene`), file này lo chữ và
 * tấm ảnh khép lại trang (`thankYou.photo`) tan lên từ trời đèn đó.
 */
export function ThankYou() {
  const photo = thankYou.photo;

  return (
    <SectionWrapper
      section="thankYou"
      width="prose"
      labelledBy="thank-you-title"
      className="flex min-h-[100svh] flex-col justify-center"
    >
      <div className="relative">
        {/* Đèn của trời phía sau bay ngang qua chữ — lớp tối mềm giữ chữ đọc được */}
        <div
          aria-hidden
          className="scrim-radial pointer-events-none absolute -inset-x-[20%] -inset-y-[35%] -z-10"
        />
        <Reveal className="flex flex-col items-center gap-stack text-center">
          <Heading level="h2" id="thank-you-title">
            {thankYou.title}
          </Heading>
          <div className="flex flex-col">
            {thankYou.lines.map((line) => (
              <Lead key={line}>{line}</Lead>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150} className="mt-block flex flex-col items-center gap-tight text-center">
          <Script>{thankYou.signature}</Script>
          {couple.hashtag ? <Eyebrow>{couple.hashtag}</Eyebrow> : null}
        </Reveal>
      </div>

      {photo ? (
        /* Tràn hết bề ngang trên điện thoại, chạm đáy section. Màn rộng: một
           cột giữa cao vừa màn hình, hai mép tan vào trời */
        <Reveal className="mx-[calc(50%-50vw)] mt-block -mb-section">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 40rem) 100vw, 56svh"
            className="mx-auto h-auto w-full mask-t-from-70% mask-t-to-100% sm:h-svh sm:w-auto sm:mask-x-from-80% sm:mask-x-to-100%"
          />
        </Reveal>
      ) : null}
    </SectionWrapper>
  );
}
