import Container from "@/components/ui/Container";
import { heroStats } from "@/data/site";

/** Key numbers in one ruled row under the hero. */
export default function HeroStats() {
  return (
    <Container>
      <dl className="grid gap-y-6 border-t border-border py-9 sm:grid-cols-3 sm:divide-x sm:divide-border">
        {heroStats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1 sm:px-8 sm:first:pl-0">
            <dt className="text-[15px] text-muted">{label}</dt>
            <dd className="font-display text-[44px] leading-none">{value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
