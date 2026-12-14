import type Lenis from "lenis";
import type { LenisOptions, VirtualScrollData } from "lenis";

/** seconds a glide lasts after the last wheel notch: higher = silkier, lower = snappier */
const WHEEL_SECONDS = 0.42;
/** a trackpad sends many small steps that are smooth already: only even them out */
const TRACKPAD_SECONDS = 0.18;
/** steps smaller than this many pixels come from a trackpad, a wheel notch is about 100 */
const TRACKPAD_STEP = 50;

/** starting speed of a glide from rest, so the page answers the first notch at once */
const START_SPEED = 1.4;
/** above this the curve would run past its target */
const MAX_SPEED = 3;

/** goes from 0 to 1 while t does, starting at `speed` and slowing down to a full stop */
const curve = (speed: number, t: number) =>
  speed * t * (1 - t) ** 2 + t * t * (3 - 2 * t);
const curveSpeed = (speed: number, t: number) =>
  speed * (1 - t) * (1 - 3 * t) + 6 * t * (1 - t);

/**
 * Wheel motion for Lenis. Its own `lerp` makes the page jump ahead at every notch and slow
 * down again before the next one, and then creep over the last few pixels one at a time:
 * both look like stutter even when no frame is dropped. Here each notch carries on at the
 * speed the page already has, and the glide ends at a fixed moment.
 *
 * Used as Lenis' `virtualScroll`, which runs right before it reads `duration` and `easing`
 * for that wheel event.
 */
export function createWheelGlide() {
  /** the running glide: pixels to go, its length and how far along it is */
  let glide = { distance: 0, seconds: 1, speed: 0, t: 1 };

  return (lenis: Lenis, { deltaY }: VirtualScrollData) => {
    const from = lenis.animatedScroll;
    const target = Math.min(lenis.limit, Math.max(0, lenis.targetScroll + deltaY));
    const distance = target - from;
    // already heading there (the end of the page): Lenis keeps the running glide
    if (target === lenis.targetScroll || distance === 0) return;

    const seconds = Math.abs(deltaY) < TRACKPAD_STEP ? TRACKPAD_SECONDS : WHEEL_SECONDS;
    const pixelsPerSecond =
      lenis.isScrolling === "smooth"
        ? (curveSpeed(glide.speed, glide.t) * glide.distance) / glide.seconds
        : 0;
    const speed = Math.min(
      MAX_SPEED,
      Math.max(START_SPEED, (pixelsPerSecond * seconds) / distance),
    );

    const next = { distance, seconds, speed, t: 0 };
    glide = next;
    lenis.options.duration = seconds;
    lenis.options.easing = (t) => {
      next.t = t;
      return curve(speed, t);
    };
  };
}

/** in-page #links: a calm start and stop, whatever the last wheel glide was */
export const anchorGlide: LenisOptions["anchors"] = {
  duration: 0.9,
  easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
};
