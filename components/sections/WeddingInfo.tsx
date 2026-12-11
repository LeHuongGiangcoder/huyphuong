import { LanternFlight } from "@/components/experience/LanternFlight";
import { ButtonLink } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Caption, Eyebrow, Heading, Subtitle } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ceremony, families, venue, weddingInfo } from "@/content/client";
import { googleCalendarUrl } from "@/lib/calendar";

/**
 * "Ngày Trọng Đại": thời gian và địa điểm, xếp theo thứ bậc của một tấm thiệp:
 *
 *   tiêu đề section
 *   ── KHI NÀO ──  thứ (nhãn) → NGÀY (số lớn nhất trang) → giờ → ngày âm (ghi chú)
 *   ◆
 *   ── Ở ĐÂU ──    nhãn → tên nơi tổ chức → loại tiệc (nghiêng) → địa chỉ → nút
 *
 * Mỗi khối có đúng một điểm nhìn: ngày cưới ở khối trên, tên nhà hàng ở khối
 * dưới; mọi thứ còn lại lùi một bậc về cỡ hoặc màu.
 *
 * Mở section: chiếc đèn lớn (LanternFlight) đứng giữa màn rồi trôi lên góc
 * trên bên trái, chữ hiện so le khi đèn đã nhường chỗ. Vì vậy `delay` của các
 * <Reveal> ở đây tính từ lúc đèn bắt đầu bay (xem `lanternFlight`), và khối chữ
 * đứng ở nửa dưới màn hình để đèn chiếm nửa trên.
 */
export function WeddingInfo() {
  return (
    <SectionWrapper
      section="weddingInfo"
      width="prose"
      labelledBy="wedding-info-title"
      className="flex min-h-[100svh] flex-col justify-end"
    >
      <LanternFlight />

      <div className="flex flex-col items-center gap-block text-center">
        <Reveal delay={3000}>
          <Heading level="h2" id="wedding-info-title">
            {weddingInfo.title}
          </Heading>
        </Reveal>

        {/* Khi nào */}
        <Reveal delay={3350} className="flex flex-col items-center gap-tight">
          <Eyebrow>{ceremony.weekday}</Eyebrow>
          <p className="type-numeral text-title">{ceremony.dateShort}</p>
          <p className="type-numeral text-tone-fg">
            {ceremony.timeLabel}
            <span className="type-lead text-tone-muted"> · {weddingInfo.timeCaption}</span>
          </p>
          <Caption className="italic">{ceremony.lunar}</Caption>
        </Reveal>

        <Reveal delay={3700}>
          <Divider diamond />
        </Reveal>

        {/* Ở đâu */}
        <Reveal delay={4000} className="flex flex-col items-center gap-tight">
          <Eyebrow>{weddingInfo.venueLabel}</Eyebrow>
          {/* "Phòng – Toà nhà": mỗi vế một dòng, không vắt chữ giữa chừng */}
          <Heading level="h3">
            {venue.name.split(" – ").map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))}
          </Heading>
          {venue.hall ? <Subtitle>{venue.hall}</Subtitle> : null}
          <Caption>{venue.address}</Caption>
          <div className="mt-stack flex flex-wrap justify-center gap-tight">
            <ButtonLink
              href={venue.mapUrl}
              target="_blank"
              rel="noreferrer noopener"
              variant="primary"
              className="min-w-0! px-tight!"
            >
              {venue.mapLabel}
            </ButtonLink>
            <ButtonLink
              href={googleCalendarUrl()}
              target="_blank"
              rel="noreferrer noopener"
              variant="primary"
              className="min-w-0! px-tight!"
            >
              {weddingInfo.calendarLabel}
            </ButtonLink>
          </div>
        </Reveal>

        {weddingInfo.showFamilies ? (
          <Reveal delay={4300} className="flex flex-col items-center gap-block sm:flex-row sm:items-start sm:justify-center">
            {families.map((family) => (
              <div key={family.side} className="flex flex-col items-center gap-tight">
                <Eyebrow>{family.side}</Eyebrow>
                <ul className="flex flex-col gap-tight">
                  {family.people.map((person) => (
                    <li key={person.name} className="type-body">
                      <span className="text-tone-muted">{person.role} </span>
                      {person.name}
                    </li>
                  ))}
                </ul>
                <Caption>{family.home}</Caption>
              </div>
            ))}
          </Reveal>
        ) : null}
      </div>
    </SectionWrapper>
  );
}
