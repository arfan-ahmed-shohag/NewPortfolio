/**
 * Runs in <head> before the first paint (app/layout.tsx): puts `data-lite` on <html> on a
 * weak phone or computer (4 GB memory or 4 cores and less) or with data saver on.
 * globals.css then drops the decorative animations and the scripts below keep the
 * browser's own scrolling. Safari and Firefox do not tell the memory, and an iPhone
 * reports few cores although it is fast, so there only 2 cores count as weak.
 */
export const liteScript = `(()=>{const n=navigator,m=n.deviceMemory,c=n.hardwareConcurrency||8;if((m?m<=4||c<=4:c<=2)||n.connection?.saveData)document.documentElement.dataset.lite=""})()`;

/** for a computer that turns out to be slow while it is used */
export function markLite() {
  document.documentElement.dataset.lite = "";
}

/** true when motion should be left out: a weak device, or the visitor asked for less */
export function wantsLessMotion() {
  return (
    "lite" in document.documentElement.dataset ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
