/**
 * Hero background shared by the home and projects heroes: mint glow from the top plus
 * a masked dot grid. The parent section needs `relative isolate overflow-hidden`.
 */
export default function HeroBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,color-mix(in_srgb,var(--accent-deep)_60%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden
        className="bg-dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />
    </>
  );
}
