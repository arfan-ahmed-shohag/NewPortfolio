"use client";

import { useEffect } from "react";

/**
 * elements whose never-ending animations (and their children's) only run on screen.
 * Even GPU animations make Chrome restyle the element on every frame, so the small
 * pulsing dots and floating glows are included too (they ran forever off screen).
 */
const SELECTOR = ".pause-offscreen, .animate-ping, .animate-float-glow";

/** a little before an element scrolls in, so its motion is already running */
const ROOT_MARGIN = "120px 0px";

/** a bit longer than ScrollEffects' SETTLE_MS (500) */
const SETTLE_MS = 700;

/**
 * On <html> while the page scrolls, however it is scrolled (Lenis, touch, keyboard).
 * globals.css hides the card border lights and pulsing dots then.
 */
const SCROLLING = "page-scrolling";

/** how long the page must be still before it counts as stopped: long enough that the lights do
 *  not go on and off between two turns of the wheel */
const STILL_MS = 300;

const isEndless = (animation: Animation) =>
  animation.effect?.getComputedTiming().iterations === Infinity;

/** reveal animations (layout/ScrollEffects) still waiting or running on the element's ancestors */
function pendingReveals(el: Element) {
  const found: Promise<unknown>[] = [];
  for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
    node.getAnimations().forEach((animation) => {
      if (!isEndless(animation) && animation.playState !== "finished") {
        // a cancelled reveal (page change) rejects: carry on anyway
        found.push(animation.finished.catch(() => undefined));
      }
    });
  }
  return found;
}

/**
 * Pauses the endless decorative animations (card border light, tech orbit, pulsing dots,
 * floating glows) while they are off screen, so they cost nothing then. When one scrolls in, it waits for the
 * element's scroll reveal to finish before it plays again: started inside an invisible
 * (opacity 0) card, Chrome cannot hand the animation to the GPU and runs it on the
 * main thread every frame, which made scrolling lag. Uses the Web Animations API only,
 * never touching the markup (see ScrollEffects for why).
 */
export default function PauseOffscreen() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const visible = new Set<Element>();
    const endless = (target: Element) => target.getAnimations({ subtree: true }).filter(isEndless);

    // While the page scrolls the on-screen ones are paused too: every running decorative
    // animation (orbit pulses, border lights, pings) adds work to every scroll frame, and
    // nobody watches a border light while flicking the page.
    let scrolling = false;
    let stillTimer = 0;
    const playVisible = () =>
      visible.forEach((target) => {
        if (!pendingReveals(target).length) endless(target).forEach((animation) => animation.play());
      });
    const html = document.documentElement;
    const onStill = () => {
      scrolling = false;
      html.classList.remove(SCROLLING);
      playVisible();
    };
    // must stay this small: reading scrollY (or any size) here would force a layout per event
    const onScroll = () => {
      window.clearTimeout(stillTimer);
      stillTimer = window.setTimeout(onStill, STILL_MS);
      if (scrolling) return;
      scrolling = true;
      html.classList.add(SCROLLING);
      visible.forEach((target) => endless(target).forEach((animation) => animation.pause()));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(async ({ target, isIntersecting }) => {
          if (!isIntersecting) {
            visible.delete(target);
            endless(target).forEach((animation) => animation.pause());
            return;
          }

          visible.add(target);
          const reveals = pendingReveals(target);
          if (reveals.length || scrolling) {
            // stay still until the card is visible, then restart (a fresh start is
            // what lets the browser move it to the GPU); during a scroll, the scroll's
            // end restarts it
            endless(target).forEach((animation) => animation.pause());
            await Promise.all(reveals);
          }
          if (visible.has(target) && !scrolling) {
            endless(target).forEach((animation) => animation.play());
          }
        });
      },
      { rootMargin: ROOT_MARGIN },
    );

    // start watching only after ScrollEffects has hidden what is below the fold, so the
    // reveal it is waiting for can be seen
    const timers = new Set<number>();
    const watchLater = (root: ParentNode) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (root instanceof Element && root.matches(SELECTOR)) observer.observe(root);
        root.querySelectorAll(SELECTOR).forEach((el) => observer.observe(el));
      }, SETTLE_MS);
      timers.add(timer);
    };
    watchLater(document);

    // new pages, streamed <Suspense> content and re-filtered project cards
    const mutations = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) =>
        addedNodes.forEach((node) => node instanceof Element && watchLater(node)),
      );
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(stillTimer);
      html.classList.remove(SCROLLING);
      mutations.disconnect();
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return null;
}
