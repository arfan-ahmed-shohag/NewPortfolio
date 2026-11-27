"use client";

import { useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

/** All projects with category filter chips. */
export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  // cards only animate after the visitor has used the filter, not on first load
  const [hasFiltered, setHasFiltered] = useState(false);
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="flex w-full flex-col items-center gap-10">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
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

      <div className="grid w-full gap-6 md:grid-cols-2 lg:gap-8">
        {visible.map((project, i) => (
          // the filter is part of the key so every card re-enters on each change
          <div
            key={`${filter}-${project.slug}`}
            className={`grid ${hasFiltered ? "animate-card-in" : ""}`}
            style={{ "--delay": `${i * 0.1}s` } as React.CSSProperties}
          >
            <ProjectCard project={project} glowDelay={`-${i * 2.3}s`} />
          </div>
        ))}
      </div>
    </div>
  );
}
