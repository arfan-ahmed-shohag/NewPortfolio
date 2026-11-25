import { FaGraduationCap, FaRegCalendar } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionBadge from "@/components/ui/SectionBadge";
import { education } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

export default function Education() {
  return (
    <section className="relative py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Education</SectionBadge>
          <h2 className="heading-section uppercase">
            Academic{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Background
            </span>
          </h2>
        </div>

        <div className="flex w-full max-w-4xl flex-col gap-4">
          {education.map((item, i) => (
            <GlassCard
              key={item.degree}
              glowDelay={`-${i * 3}s`}
              className="gap-5 sm:flex-row sm:items-center"
            >
              <ToolTile Icon={FaGraduationCap} accent className="relative w-16 shrink-0" />
              <div className="relative flex flex-col gap-2">
                <h3 className="font-serif text-[24px] italic leading-tight text-accent">
                  {item.degree}
                </h3>
                <p className="text-[16px] text-foreground/90">{item.school}</p>
                <p className="inline-flex items-center gap-2 text-[13px] text-muted">
                  <FaRegCalendar className="size-3.5 text-accent" />
                  {formatMonthYear(item.start)} – {formatMonthYear(item.end)}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
