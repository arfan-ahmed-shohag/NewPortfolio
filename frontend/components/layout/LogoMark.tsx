/**
 * Brand mark: a folded "A" (Arfan Ahmed). Two ribbon legs, mint over deep teal like
 * the site's layered surfaces, joined by a crossbar that sits like a code cursor.
 * Same geometry as app/icon.svg (the favicon): change both together.
 */
export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" fill="none" className={className}>
      <defs>
        <linearGradient id="logo-right" x1="24" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--accent-deep)" }} />
        </linearGradient>
      </defs>
      {/* right leg (behind) */}
      <path d="M19 6H29L44 42H33.5L19 6Z" fill="url(#logo-right)" />
      {/* left leg (front) */}
      <path d="M19 6H29L14.5 42H4L19 6Z" className="fill-accent" />
      {/* crossbar / cursor */}
      <rect
        x="17.5"
        y="29"
        width="13"
        height="6"
        rx="1.5"
        className="fill-foreground transition-transform duration-300 group-hover:translate-y-[-2px]"
      />
    </svg>
  );
}
