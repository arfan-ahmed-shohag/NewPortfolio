import { FaArrowDown } from "react-icons/fa6";
import { socials } from "@/components/ui/socials";

/** Social links pinned to the left edge of the screen on every page (lg and up). */
export default function SocialRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex 2xl:left-6"
    >
      <div className="flex flex-col items-center gap-2 text-accent/80">
        <span className="h-20 w-px bg-linear-to-b from-transparent to-accent/70" />
        <FaArrowDown className="size-3" />
      </div>

      <ul className="flex flex-col gap-3">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <Icon aria-hidden className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
