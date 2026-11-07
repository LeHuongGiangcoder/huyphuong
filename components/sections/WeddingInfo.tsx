import { Caption, Eyebrow, Heading, Subtitle } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ceremony, families, venue, weddingInfo } from "@/content/client";
import { googleCalendarUrl } from "@/lib/calendar";

/**
 * "The Wedding Day": ngày, giờ, địa điểm.
 *
 * Khối chữ nằm ở nửa dưới màn hình để chiếc đèn lớn của tranh nền chiếm nửa
 * trên — giống một tấm thiệp in. Khối bố mẹ hai bên chỉ hiện khi
 * `weddingInfo.showFamilies` bật.
 */
export function WeddingInfo() {
  return (
    <SectionWrapper
      section="weddingInfo"
      width="prose"
      labelledBy="wedding-info-title"
      className="flex min-h-[100svh] flex-col justify-end"
    >
      <div className="flex flex-col items-center gap-block text-center">
        <Reveal className="flex flex-col items-center gap-stack">
          <Heading level="h2" id="wedding-info-title">
            {weddingInfo.title}
          </Heading>
          <p className="type-numeral text-h1">{ceremony.dateShort}</p>
          <p className="type-numeral text-h2">
            {ceremony.weekday} <span aria-hidden>|</span> {ceremony.timeLabel}
          </p>
        </Reveal>

        <Reveal delay={120} className="flex flex-col items-center gap-tight">
          <Subtitle>{venue.name}</Subtitle>
          <Subtitle>{venue.address}</Subtitle>
          <Subtitle>{venue.hall}</Subtitle>
          <div className="mt-stack flex flex-wrap items-center justify-center gap-stack text-h4">
            <a href={venue.mapUrl} target="_blank" rel="noreferrer noopener" className="link-quiet">
              {venue.mapLabel}
            </a>
            <a href={googleCalendarUrl()} target="_blank" rel="noreferrer noopener" className="link-quiet">
              {weddingInfo.calendarLabel}
            </a>
          </div>
        </Reveal>

        {weddingInfo.showFamilies ? (
          <Reveal className="flex flex-col items-center gap-block sm:flex-row sm:items-start sm:justify-center">
            {families.map((family) => (
              <div key={family.side} className="flex flex-col items-center gap-tight">
                <Eyebrow>{family.side}</Eyebrow>
                <ul className="flex flex-col gap-tight">
                  {family.people.map((person) => (
                    <li key={person.name} className="type-lead not-italic">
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
