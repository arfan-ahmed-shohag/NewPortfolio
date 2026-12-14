"use client";

import Image from "next/image";
import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import { isCloudinary } from "@/lib/cloudinary";
import type { Project } from "@/lib/projects";
import { categoryIcon } from "../categoryIcon";
import ProjectPlaceholder from "../ProjectPlaceholder";
import ShotWindow from "../ShotWindow";

type ProjectShowcaseProps = {
  project: Pick<Project, "title" | "category" | "image" | "gallery" | "liveUrl">;
};

/** pixels per second; the large window can move a little faster than the cards */
const PAGE_SPEED = 170;

const windowSize = "relative aspect-[4/5] bg-background sm:aspect-[16/10] lg:aspect-[16/9]";

/**
 * Large browser window with the project's screenshots: hover it and the page scrolls
 * down by itself (`.shot-window`; touch screens scroll it by hand); with a `gallery` each page gets a tab. Shows the placeholder page until then.
 */
export default function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const { title, category, image, gallery, liveUrl } = project;
  const pages = gallery.length ? gallery : image ? [{ label: "Home", image }] : [];
  const [active, setActive] = useState(0);
  const page = pages[active];
  const address = liveUrl ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : title;

  return (
    <GlassCard padded={false}>
      {/* window bar */}
      <div className="relative flex items-center gap-4 border-b border-foreground/10 px-4 py-3 sm:px-5">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="size-2.5 rounded-full bg-accent/50" />
          <span className="size-2.5 rounded-full bg-accent/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md border border-foreground/10 bg-background/60 px-3 py-1 font-mono text-[12px] text-muted">
          {address}
        </span>
        <span className="hidden shrink-0 text-[13px] text-muted sm:block">
          {page ? (
            <>
              <span className="pointer-coarse:hidden">Hover to explore</span>
              <span className="hidden pointer-coarse:inline">Scroll to explore</span>
            </>
          ) : (
            "Screenshots coming soon"
          )}
        </span>
      </div>

      {pages.length > 1 && (
        <div
          role="group"
          aria-label="Project pages"
          className="relative flex gap-2 overflow-x-auto border-b border-foreground/10 px-4 py-3 sm:px-5"
        >
          {pages.map((item, i) => (
            <button
              key={item.image}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-lg border px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                i === active
                  ? "border-accent/60 bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {page ? (
        // the key restarts from the top when the tab changes
        <ShotWindow
          key={page.image}
          speed={PAGE_SPEED}
          tabIndex={0}
          role="region"
          aria-label={`${title}: ${page.label} page screenshot`}
          className={`${windowSize} focus-visible:outline-2 focus-visible:outline-accent`}
        >
          <Image
            src={page.image}
            alt={`${title}: ${page.label} page`}
            width={1440}
            height={2400}
            unoptimized={!isCloudinary(page.image)}
            sizes="(min-width: 1440px) 1400px, 100vw"
            className="h-auto w-full"
          />
        </ShotWindow>
      ) : (
        // the placeholder scrolls on hover, like the cards
        <div className={`${windowSize} overflow-hidden`}>
          <ProjectPlaceholder Icon={categoryIcon(category)} />
        </div>
      )}
    </GlassCard>
  );
}
