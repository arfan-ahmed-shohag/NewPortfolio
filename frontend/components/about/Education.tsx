import { FaGraduationCap, FaLocationDot } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

/** Static discs behind the graduation cap (diameter %, accent tint %). */
const layers = [
  { size: 100, tone: 5 },
  { size: 70, tone: 11 },
  { size: 42, tone: 18 },
];

export default function Education() {
  return (
    <section className="relative overflow-hidden section-y">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          badge="Education"
          title="Academic"
          accent="Background"
          subtitle="The foundation behind how I design and build software."
        />

        <div className="flex w-full max-w-6xl flex-col gap-4">
          {education.map((item, i) => (
            <div key={item.degree} className="reveal">
              <GlassCard
                padded={false}
                glowDelay={`-${i * 3}s`}
                className="md:grid md:grid-cols-[300px_1fr]"
              >
                {/* emblem */}
                <div className="relative flex items-center justify-center border-b border-foreground/10 p-8 md:border-b-0 md:border-r">
                  <div className="relative aspect-square w-full max-w-[220px]">
                    {layers.map(({ size, tone }) => (
                      <div
                        key={size}
                        aria-hidden
                        className="orbit-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={
                          {
                            width: `${size}%`,
                            height: `${size}%`,
                            "--tone": `${tone}%`,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                    <ToolTile
                      Icon={FaGraduationCap}
                      accent
                      className="absolute left-1/2 top-1/2 w-[32%] -translate-x-1/2 -translate-y-1/2"
                    />
                  </div>
                </div>

                {/* details */}
                <div className="relative flex flex-col justify-center gap-5 p-7 lg:p-10">
                  <h3 className="font-serif text-[30px] italic leading-tight text-accent lg:text-[38px]">
                    {item.degree}
                  </h3>
                  <p className="inline-flex items-start gap-3 text-[18px] text-foreground">
                    <FaLocationDot className="mt-1.5 size-4 shrink-0 text-accent" />
                    {item.school}
                  </p>

                  {/* study period */}
                  <div className="mt-2 flex flex-col gap-3">
                    <div className="relative h-1.5 rounded-full bg-linear-to-r from-accent-deep to-accent">
                      <span className="absolute -left-0.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-accent bg-background" />
                      <span className="absolute -right-0.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-accent bg-accent shadow-[0_0_14px_var(--accent)]" />
                    </div>
                    <div className="flex justify-between font-display text-[16px] font-semibold text-foreground">
                      <span>{formatMonthYear(item.start)}</span>
                      <span>{formatMonthYear(item.end)}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
