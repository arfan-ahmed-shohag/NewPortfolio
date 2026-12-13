import type Lenis from "lenis";

/**
 * The page's Lenis instance, if smooth scrolling is running (mouse / trackpad devices
 * only, created lazily by layout/SmoothScroll). Read it at use time: it is undefined
 * on touch devices, with reduced motion and until Lenis has loaded.
 */
let instance: Lenis | undefined;

export const getLenis = () => instance;

export function setLenis(lenis: Lenis | undefined) {
  instance = lenis;
}
