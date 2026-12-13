type GlassCardProps = {
  children: React.ReactNode;
  /** extra classes, e.g. `gap-6` or grid column spans */
  className?: string;
  /** negative animation delay so each card's border light starts at a different point */
  glowDelay?: string;
  /** set false for edge-to-edge content (e.g. a screenshot on top of the card) */
  padded?: boolean;
};

/**
 * The site's card: glassy gradient, light pooling at the top, hover tint and a mint
 * light gliding around the border (.card-glow-border). Use it for every card so they
 * all match. Add `gap-*` via className; padding is built in unless `padded` is false.
 */
export default function GlassCard({
  children,
  className = "",
  glowDelay = "0s",
  padded = true,
}: GlassCardProps) {
  return (
    <article
      style={{ "--delay": glowDelay } as React.CSSProperties}
      className={`skill-card group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-linear-to-b from-surface/80 to-background/70 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] transition-colors duration-300 hover:border-accent/35 ${padded ? "p-7" : ""} ${className}`}
    >
      {/* mint light gliding around the border (GPU-only rotation, see globals.css) */}
      <span aria-hidden className="card-glow-border pause-offscreen">
        <span />
      </span>
      {/* soft light pooling at the top of the card */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(ellipse_65%_80%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_38%,transparent),transparent_75%)]"
      />
      {children}
    </article>
  );
}
