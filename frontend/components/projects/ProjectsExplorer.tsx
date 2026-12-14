"use client";

import { useState } from "react";

export type ExplorerItem = {
  slug: string;
  category: string;
  /** the project's card, rendered on the server */
  card: React.ReactNode;
};

type ProjectsExplorerProps = {
  items: ExplorerItem[];
  categories: string[];
};

/**
 * All projects with category filter chips. The cards come ready-made from the server
 * (ProjectsList), so the project data itself never ships to the browser: this only
 * knows each card's category.
 */
export default function ProjectsExplorer({ items, categories }: ProjectsExplorerProps) {
  const [filter, setFilter] = useState("All");
  // cards only animate after the visitor has used the filter, not on first load
  const [hasFiltered, setHasFiltered] = useState(false);
  const filters = ["All", ...categories];
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);

  return (
    <div className="flex w-full flex-col items-center gap-10">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((item) => item.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (f === filter) return;
                setFilter(f);
                setHasFiltered(true);
              }}
              className={`rounded-full border px-4 py-1.5 text-[14px] font-medium transition-colors duration-300 ${
                active
                  ? "border-accent/60 bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {f} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="card-list grid w-full gap-6 md:grid-cols-2 lg:gap-8">
        {visible.map((item, i) => (
          // the filter is part of the key so every card re-enters on each change
          <div
            key={`${filter}-${item.slug}`}
            className={`grid ${hasFiltered ? "animate-card-in" : ""}`}
            style={{ "--delay": `${i * 0.1}s` } as React.CSSProperties}
          >
            {item.card}
          </div>
        ))}
      </div>
    </div>
  );
}
