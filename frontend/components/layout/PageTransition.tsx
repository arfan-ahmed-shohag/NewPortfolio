"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import type Lenis from "lenis";
import { useLenis } from "lenis/react";

/** must match the .page-leave duration in globals.css */
const LEAVE_MS = 350;
/** a bit longer than .page-enter, used to clean the class up */
const ENTER_MS = 650;

/** Zoom around the middle of what is on screen, however far the page is scrolled. */
function centreOnViewport(el: HTMLElement) {
  const y = window.innerHeight / 2 - el.getBoundingClientRect().top;
  el.style.transformOrigin = `50% ${y}px`;
}

function clear(el: HTMLElement) {
  el.classList.remove("page-leave", "page-enter");
  el.style.transformOrigin = "";
  document.documentElement.classList.remove("page-transitioning");
}

/** stop any smooth-scroll glide where it is and let the wheel move the page again */
function releaseScroll(lenis: Lenis | undefined) {
  lenis?.reset();
  lenis?.unlock();
}

/** The link's destination if this click is a normal in-app navigation to another page. */
function internalDestination(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = (event.target as Element | null)?.closest?.("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return null;
  if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return null;

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null;
  // files (e.g. the CV) are not pages
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return null;

  return `${url.pathname}${url.search}${url.hash}`;
}

/**
 * Page switch animation: the current page zooms in slightly while it blurs out, then
 * the next page settles into place from a little smaller. Navbar and floating
 * buttons stay still because only <main> animates.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const timer = useRef<number | undefined>(undefined);

  // smooth scroll (layout/SmoothScroll): no glide may drag the page while it switches
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // leave: hold the navigation until the old page has faded out
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const href = internalDestination(event);
      const main = document.querySelector("main");
      if (!href || !main) return;

      // stops <Link> from navigating immediately; its own onClick handlers still run
      event.preventDefault();
      window.clearTimeout(timer.current);
      // freeze the scroll: the leave animation is centred on what is on screen now
      lenisRef.current?.reset();
      lenisRef.current?.lock();
      clear(main);
      centreOnViewport(main);
      document.documentElement.classList.add("page-transitioning");
      main.classList.add("page-leave");

      timer.current = window.setTimeout(() => {
        lenisRef.current?.reset();
        router.push(href);
        // safety net: never leave the page invisible (or the scroll locked) if navigation stalls
        timer.current = window.setTimeout(() => {
          clear(main);
          releaseScroll(lenisRef.current);
        }, 4000);
      }, LEAVE_MS);
    };

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // enter: runs before the new page is painted (also for back / forward)
  useLayoutEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    releaseScroll(lenisRef.current);

    const main = document.querySelector("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.clearTimeout(timer.current);
    clear(main);
    centreOnViewport(main);
    document.documentElement.classList.add("page-transitioning");
    main.classList.add("page-enter");
    timer.current = window.setTimeout(() => clear(main), ENTER_MS);
  }, [pathname]);

  return null;
}
