import { Lead, SectionHead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { agenda } from "@/content/client";

/**
 * "The Celebration": trình tự buổi tiệc. Giờ in to màu nhấn, bên dưới là tên
 * phần và một câu nghiêng — đọc như một tờ chương trình in tay. Hàng chùa vẽ
 * nét ở đáy section nằm trong `design.agenda.decor`.
 */
export function Agenda() {
  return (
    <SectionWrapper
      section="agenda"
      width="prose"
      labelledBy="agenda-title"
      /* Chừa chỗ cho hàng chùa vẽ nét ở đáy (ảnh cao ~42% bề ngang) */
      className="pb-[min(46vw,20rem)]"
    >
      <SectionHead title={agenda.title} titleId="agenda-title" subtitle={agenda.subtitle} />

      <ol className="flex flex-col gap-block">
        {agenda.items.map((item, i) => (
          <Reveal as="li" key={`${item.time}-${item.title}`} delay={i * 80} className="flex flex-col gap-tight">
            <p className="type-numeral">{item.time}</p>
            <div>
              <Lead>{item.title}</Lead>
              {item.note ? <Lead>{item.note}</Lead> : null}
            </div>
          </Reveal>
        ))}
      </ol>
    </SectionWrapper>
  );
}
