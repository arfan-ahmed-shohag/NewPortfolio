import { heroStats } from "@/data/site";

export default function HeroStats() {
  return (
    <dl className="flex items-center gap-8">
      {heroStats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex flex-col gap-1 ${
            i > 0 ? "border-l border-border pl-8" : ""
          }`}
        >
          <dt className="sr-only">{stat.label}</dt>
          <dd className="font-display text-[40px] font-semibold leading-none md:text-[52px]">
            {stat.value}
          </dd>
          <span aria-hidden className="text-[13px] text-muted">
            {stat.label}
          </span>
        </div>
      ))}
    </dl>
  );
}
