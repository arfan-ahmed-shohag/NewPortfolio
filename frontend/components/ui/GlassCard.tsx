type GlassCardProps = {
  children: React.ReactNode;
  /** extra classes, e.g. `gap-6` or grid column spans */
  className?: string;
  /** set false for edge-to-edge content (e.g. a screenshot on top of the card) */
  padded?: boolean;
};

/**
 * The site's card: glassy gradient, light pooling at the top and a mint border on hover.
 * Use it for every card so they all match. Add `gap-*` via className; padding is built in
 * unless `padded` is false.
 */
export default function GlassCard({
  children,
  className = "",
  padded = true,
}: GlassCardProps) {
  return (
    <article
      className={`skill-card group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-linear-to-b from-surface/80 to-background/70 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] transition-colors duration-300 hover:border-accent/35 ${padded ? "p-7" : ""} ${className}`}
    >
      {/* soft light pooling at the top of the card */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(ellipse_65%_80%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_38%,transparent),transparent_75%)]"
      />
      {children}
    </article>
  );
}
