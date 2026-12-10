import { Caption, SectionHead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { agenda } from "@/content/client";

/**
 * "The Celebration": trình tự buổi tiệc, căn giữa như một tờ chương trình.
 * Mỗi mốc là một `.milestone`: cuộn tới thì Motion thắp đốm lửa và mốc đó
 * sáng lên (`is-lit`); đoạn dây nối phía trên mốc cũng được tô dần.
 */
export function Agenda() {
  return (
    <SectionWrapper section="agenda" width="prose" labelledBy="agenda-title">
      <SectionHead title={agenda.title} titleId="agenda-title" subtitle={agenda.subtitle} />

      <ol className="flex flex-col items-center gap-stack text-center">
        {agenda.items.map((item, i) => (
          <Reveal
            as="li"
            key={`${item.time}-${item.title}`}
            delay={i * 80}
            className="milestone flex flex-col items-center gap-tight"
          >
            <span data-milestone className="flex flex-col items-center gap-stack">
              {i > 0 ? <span className="milestone-rail h-block" aria-hidden /> : null}
              <span className="milestone-flame" aria-hidden />
            </span>
            {/* Cùng nhịp với mốc chuyện tình: số nhỏ màu nhấn → tên mục → ghi chú */}
            <p className="type-numeral text-lead">{item.time}</p>
            <div className="flex flex-col gap-tight">
              <h3 className="type-heading">{item.title}</h3>
              {item.note ? <Caption>{item.note}</Caption> : null}
            </div>
          </Reveal>
        ))}
      </ol>
    </SectionWrapper>
  );
}
