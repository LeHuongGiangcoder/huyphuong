import { Eyebrow, Heading, Lead, Script } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { couple, thankYou } from "@/content/client";

/**
 * Màn cuối: lời cảm ơn giữa bầu trời đèn lúc rạng sáng. Khối chữ đứng ở
 * khoảng trống giữa tranh — đèn lớn phía trên, các đèn nhỏ trôi bên dưới.
 */
export function ThankYou() {
  return (
    <SectionWrapper
      section="thankYou"
      width="prose"
      labelledBy="thank-you-title"
      className="flex min-h-[100svh] flex-col justify-center"
    >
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
    </SectionWrapper>
  );
}
