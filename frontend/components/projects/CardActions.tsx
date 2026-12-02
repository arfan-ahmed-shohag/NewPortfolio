import Link from "next/link";
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/projects";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/** a pill that fills with mint from below on hover */
const pill = `group/pill relative isolate inline-flex h-10 items-center gap-2.5 overflow-hidden rounded-full border border-foreground/10 px-4 text-[14px] font-medium text-muted transition-colors duration-300 hover:border-accent hover:text-background before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-accent before:transition-transform before:duration-300 hover:before:translate-y-0 ${focus}`;

/**
 * Card footer: "View case study" (stays on this site) on the left, small pills that
 * leave for the live website or the code on the right.
 */
export default function CardActions({ project }: { project: Project }) {
  const { slug, title, liveUrl, githubUrl } = project;

  return (
    <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-4">
      <Link
        href={`/projects/${slug}`}
        aria-label={`${title}: view case study`}
        className={`group/case inline-flex items-center gap-3 rounded-full text-[15px] font-semibold text-foreground ${focus}`}
      >
        {/* the arrow runs through the circle */}
        <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-full bg-accent text-background">
          <FaArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-300 group-hover/case:translate-x-10"
          />
          <FaArrowRight
            aria-hidden
            className="absolute size-3.5 -translate-x-10 transition-transform duration-300 group-hover/case:translate-x-0"
          />
        </span>
        <span className="bg-linear-to-r from-accent to-accent bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size,color] duration-300 group-hover/case:bg-[length:100%_1px] group-hover/case:text-accent">
          View case study
        </span>
      </Link>

      <div className="flex items-center gap-2">
        {githubUrl && (
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: source code on GitHub (new tab)`}
            className={`${pill} w-10 justify-center px-0`}
          >
            <FaGithub aria-hidden className="size-4" />
          </Link>
        )}
        {liveUrl && (
          <Link
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: visit the live website (new tab)`}
            className={pill}
          >
            {/* "online" dot */}
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-accent transition-colors duration-300 group-hover/pill:bg-background" />
            </span>
            Live site
            <FaArrowUpRightFromSquare
              aria-hidden
              className="size-3 transition-transform duration-300 group-hover/pill:-translate-y-0.5 group-hover/pill:translate-x-0.5"
            />
          </Link>
        )}
      </div>
    </div>
  );
}
