"use client";

import { useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

/** All projects with category filter chips. */
export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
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
              onClick={() => setFilter(f)}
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

      {/* on tablet (2 columns) a lone last card spans both so there is never an empty cell */}
      <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            glowDelay={`-${i * 2.3}s`}
            className="md:max-lg:last:odd:col-span-2"
          />
        ))}
      </div>
    </div>
  );
}
