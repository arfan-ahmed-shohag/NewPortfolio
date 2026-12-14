"use client";

import { useEffect, useRef, useState } from "react";

type CardShotProps = {
  /** srcset of the whole page's screenshot */
  full: string;
  sizes: string;
  /** scrolling speed in pixels per second: lower is slower */
  speed: number;
  className: string;
  /** the top of the page, which is all a card shows until it is hovered */
  children: React.ReactNode;
};

/** mouse devices only: a touch screen never hovers, so it never needs the whole page */
const HOVER = "(hover: hover) and (pointer: fine)";

/**
 * A card's window over a project page. The whole page's screenshot (4x the size of its
 * top) is fetched the first time the surrounding card (`group`) is hovered or focused;
 * once it can be drawn it takes the top's place and glides to its bottom (`.shot-ready`
 * in globals.css).
 */
export default function CardShot({ full, sizes, speed, className, children }: CardShotProps) {
  const frame = useRef<HTMLDivElement>(null);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const card = frame.current?.closest(".group");
    if (!card || !window.matchMedia(HOVER).matches) return;
    const want = () => setWanted(true);
    card.addEventListener("pointerenter", want, { once: true });
    card.addEventListener("focusin", want, { once: true });
    return () => {
      card.removeEventListener("pointerenter", want);
      card.removeEventListener("focusin", want);
    };
  }, []);

  const show = async (image: HTMLImageElement) => {
    // drawn only when decoded, so the swap doesn't hold up a frame
    await image.decode().catch(() => undefined);
    if (!frame.current) return;
    const distance = image.offsetHeight - frame.current.clientHeight;
    frame.current.style.setProperty("--shot-time", `${Math.max(distance, 0) / speed}s`);
    setReady(true);
  };

  return (
    <div
      ref={frame}
      className={`shot-window shot-card shot-lazy absolute inset-0 ${ready ? "shot-ready" : ""}`}
    >
      {children}
      {wanted && (
        // eslint-disable-next-line @next/next/no-img-element -- already sized by Cloudinary
        <img
          alt=""
          srcSet={full}
          sizes={sizes}
          decoding="async"
          onLoad={(event) => show(event.currentTarget)}
          className={`shot-full absolute inset-x-0 top-0 ${className}`}
        />
      )}
    </div>
  );
}
