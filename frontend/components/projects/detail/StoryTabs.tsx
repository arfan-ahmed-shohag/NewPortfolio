"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaArrowRight, FaCompass, FaLightbulb, FaPuzzlePiece } from "react-icons/fa6";
import GlassCard from "@/components/ui/GlassCard";

export type Chapter = {
  id: "overview" | "challenge" | "solution";
  title: string;
  text: string;
};

const icons: Record<Chapter["id"], IconType> = {
  overview: FaCompass,
  challenge: FaPuzzlePiece,
  solution: FaLightbulb,
};

const number = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The story as clickable steps: a numbered track on the left, the chosen chapter large
 * on the right. All chapters share one grid cell, so the card never jumps in height.
 */
export default function StoryTabs({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const many = chapters.length > 1;
  const next = (active + 1) % chapters.length;

  return (
    <GlassCard padded={false}>
      <div className={`relative grid ${many ? "xl:grid-cols-[280px_1fr]" : ""}`}>
        {many && (
          <ol className="flex flex-col gap-2 border-b border-foreground/10 p-4 sm:p-5 xl:justify-center xl:border-b-0 xl:border-r">
            {chapters.map((chapter, i) => {
              const Icon = icons[chapter.id];
              const on = i === active;
              return (
                <li key={chapter.id} className="relative">
                  {/* track joining the steps; fills up to the chosen one */}
                  {i < chapters.length - 1 && (
                    <span
                      aria-hidden
                      className={`absolute left-[34px] top-[58px] h-5 w-px transition-colors duration-500 ${
                        i < active ? "bg-accent" : "bg-border"
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    className={`group/step flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent ${
                      on
                        ? "border-accent/50 bg-accent/10"
                        : "border-transparent hover:border-foreground/10 hover:bg-foreground/5"
                    }`}
                  >
                    <span
                      className={`tool-tile flex size-11 shrink-0 items-center justify-center rounded-xl ${
                        on ? "tool-tile-accent" : ""
                      }`}
                    >
                      <Icon
                        aria-hidden
                        className={`size-5 transition-colors ${on ? "text-accent" : "text-muted group-hover/step:text-accent"}`}
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-mono text-[12px] text-accent/70">{number(i)}</span>
                      <span
                        className={`whitespace-nowrap text-[15px] font-semibold transition-colors ${on ? "text-foreground" : "text-muted"}`}
                      >
                        {chapter.title}
                      </span>
                    </span>
                    <FaArrowRight
                      aria-hidden
                      className={`size-3 shrink-0 text-accent transition-all duration-300 ${
                        on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        )}

        <div className="grid min-w-0">
          {chapters.map((chapter, i) => (
            <div
              key={chapter.id}
              className={`relative col-start-1 row-start-1 flex min-h-[300px] flex-col justify-center gap-5 overflow-hidden p-7 transition-all duration-500 motion-reduce:transition-none sm:p-10 ${
                i === active ? "visible translate-y-0 opacity-100" : "invisible translate-y-5 opacity-0"
              }`}
            >
              {/* huge faded step number */}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-8 right-4 select-none font-serif text-[160px] italic leading-none text-accent/10 sm:text-[200px]"
              >
                {number(i)}
              </span>
              <h3 className="relative font-serif text-[36px] italic leading-tight text-accent sm:text-[44px]">
                {chapter.title}
              </h3>
              <p className="relative max-w-3xl text-[18px] leading-relaxed text-foreground/90 sm:text-[20px]">
                {chapter.text}
              </p>
              {many && (
                <button
                  type="button"
                  onClick={() => setActive(next)}
                  className="group/next relative inline-flex w-fit items-center gap-2 rounded text-[14px] font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {next === 0 ? "Start again" : `Next: ${chapters[next].title}`}
                  <FaArrowRight
                    aria-hidden
                    className="size-3 transition-transform duration-300 group-hover/next:translate-x-1"
                  />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
