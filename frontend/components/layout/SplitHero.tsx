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
          <SectionBadge>{badge}</SectionBadge>

          <h1 className="heading-page uppercase">{title}</h1>

          <p className="description max-w-xl text-muted">{description}</p>

          <ul className="flex flex-wrap gap-x-6 gap-y-3">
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

          <div className="flex flex-wrap gap-3 pt-2">{actions}</div>
        </div>

        <div className="min-w-0">{aside}</div>
      </Container>
    </section>
  );
}
