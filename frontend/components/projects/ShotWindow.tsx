"use client";

import { useEffect, useRef } from "react";

type ShotWindowProps = React.ComponentProps<"div"> & {
  /** scrolling speed in pixels per second: lower is slower */
  speed: number;
};

/**
 * A window over a tall screenshot (its first <img>) that glides to the bottom on hover
 * (`.shot-window` in globals.css). The duration follows the page's length, so short and
 * long screenshots move at the same calm speed.
 */
export default function ShotWindow({ speed, className = "", children, ...props }: ShotWindowProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = ref.current;
    const image = frame?.querySelector("img");
    if (!frame || !image) return;

    // runs again when the image loads or the layout resizes
    const observer = new ResizeObserver(() => {
      const distance = image.offsetHeight - frame.clientHeight;
      if (distance > 0) frame.style.setProperty("--shot-time", `${distance / speed}s`);
    });
    observer.observe(frame);
    observer.observe(image);
    return () => observer.disconnect();
  }, [speed]);

  return (
    <div ref={ref} className={`shot-window ${className}`} {...props}>
      {children}
    </div>
  );
}
