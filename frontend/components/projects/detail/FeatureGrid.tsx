"use client";

import { FaCheck } from "react-icons/fa6";

/** keeps the spotlight of a tile under the pointer */
function follow(event: React.PointerEvent<HTMLLIElement>) {
  const tile = event.currentTarget;
  const box = tile.getBoundingClientRect();
  tile.style.setProperty("--x", `${event.clientX - box.left}px`);
  tile.style.setProperty("--y", `${event.clientY - box.top}px`);
}

/** "What I delivered": numbered tiles that light up where the pointer is. */
export default function FeatureGrid({ features }: { features: string[] }) {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <h3 className="reveal flex items-center gap-4 subheading">
        What I delivered
        <span aria-hidden className="h-px flex-1 bg-linear-to-r from-accent/50 to-transparent" />
        <span className="font-mono text-[13px] text-accent">
          {features.length} {features.length === 1 ? "item" : "items"}
        </span>
      </h3>

      <ul className="grid flex-1 auto-rows-fr gap-4 sm:grid-cols-2">
        {features.map((feature, i) => (
          <li
            key={feature}
            onPointerMove={follow}
            className="reveal spotlight group/tile flex min-h-40 flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-foreground/10 bg-surface/50 p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent/50"
          >
            <span className="relative flex items-start justify-between">
              <span
                aria-hidden
                className="font-serif text-[44px] italic leading-none text-accent/35 transition-colors duration-300 group-hover/tile:text-accent"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex size-8 items-center justify-center rounded-full border border-accent/40 bg-accent/10 transition-colors duration-300 group-hover/tile:bg-accent">
                <FaCheck
                  aria-hidden
                  className="size-3 text-accent transition-colors duration-300 group-hover/tile:text-background"
                />
              </span>
            </span>
            <span className="relative text-[17px] font-medium leading-snug text-foreground">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
