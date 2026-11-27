import { FaCheck } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import SectionBadge from "@/components/ui/SectionBadge";

type SplitHeroProps = {
  badge: string;
  /** use <HeroAccent> for the italic mint words */
  title: React.ReactNode;
  description: string;
  /** short ticked points under the description */
  points: string[];
  /** buttons */
  actions: React.ReactNode;
  /** right-hand visual */
  aside: React.ReactNode;
};

export function HeroAccent({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap font-serif text-[1.15em] font-normal normal-case italic text-accent">
      {children}
    </span>
  );
}

/** same staggered entrance as the home hero */
const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

/** Hero of the inner pages: copy and actions on the left, a visual on the right. */
export default function SplitHero({
  badge,
  title,
  description,
  points,
  actions,
  aside,
}: SplitHeroProps) {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-32 lg:pb-16 lg:pt-44">
      <HeroBackdrop />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <div className="animate-fade-up" style={delay(0.05)}>
            <SectionBadge>{badge}</SectionBadge>
          </div>

          <h1 className="animate-fade-up heading-page uppercase" style={delay(0.15)}>
            {title}
          </h1>

          <p className="animate-fade-up description max-w-xl text-muted" style={delay(0.25)}>
            {description}
          </p>

          <ul className="animate-fade-up flex flex-wrap gap-x-6 gap-y-3" style={delay(0.35)}>
            {points.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2 text-[14px] text-foreground/90"
              >
                <span className="flex size-5 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                  <FaCheck className="size-2.5 text-accent" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="animate-fade-up flex flex-wrap gap-3 pt-2" style={delay(0.45)}>
            {actions}
          </div>
        </div>

        <div className="animate-fade-up relative min-w-0" style={delay(0.3)}>
          {/* soft floating glow, like the one behind the home portrait */}
          <div
            aria-hidden
            className="animate-float-glow absolute left-1/2 top-1/2 size-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-deep/40 blur-[100px]"
          />
          <div className="relative">{aside}</div>
        </div>
      </Container>
    </section>
  );
}
