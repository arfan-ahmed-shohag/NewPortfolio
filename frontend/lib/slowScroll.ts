import { markLite, wantsLessMotion } from "@/lib/device";

/** a frame that took longer than this is a slow one (under 25 frames a second) */
const SLOW_FRAME_MS = 40;
const SAMPLE_FRAMES = 120;
/** after this many good samples the device is fast enough: stop counting */
const GOOD_SAMPLES = 3;

/** the same devices layout/SmoothScroll gives Lenis to; it watches those itself */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * A phone or tablet can have plenty of memory and cores (so lib/device does not call it
 * weak) and still be too slow for the glows and endless animations. This counts the frames
 * drawn while the page scrolls and switches to the lite look when more than half of the
 * last SAMPLE_FRAMES were slow. Kept as strict as the check for computers in SmoothScroll:
 * a phone that is only busy for a moment must not change its look in the middle of a visit.
 *
 * `start` / `stop` are called by layout/ScrollState when a scroll begins and ends.
 */
export function createScrollWatch() {
  let frame = 0;
  let last = 0;
  let frames = 0;
  let slow = 0;
  let good = 0;
  let done = wantsLessMotion() || window.matchMedia(FINE_POINTER).matches;

  const tick = (now: number) => {
    if (last) {
      frames += 1;
      if (now - last > SLOW_FRAME_MS) slow += 1;
    }
    last = now;
    if (frames >= SAMPLE_FRAMES) {
      if (slow > SAMPLE_FRAMES / 2) {
        done = true;
        markLite();
        return;
      }
      good += 1;
      frames = 0;
      slow = 0;
      if (good >= GOOD_SAMPLES) {
        done = true;
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  };

  return {
    start() {
      if (done) return;
      last = 0; // the time since the last scroll is not a slow frame
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
