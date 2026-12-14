"use client";

import { useState } from "react";
import { FaImage } from "react-icons/fa6";
import { thumbnail } from "@/lib/thumbnail";

/** Top of a project's cover screenshot; its parent sets the size. */
export default function Cover({
  url,
  width,
  height,
}: {
  url: string | null;
  width: number;
  height: number;
}) {
  const [broken, setBroken] = useState<string | null>(null);
  return (
    <span className="relative flex size-full items-center justify-center overflow-hidden rounded-control border border-border bg-background text-muted">
      <FaImage aria-hidden className="size-4" />
      {url && url !== broken && (
        // The link can be to any host, which next/image would refuse.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={url}
          src={thumbnail(url, width, height)}
          alt=""
          loading="lazy"
          onError={() => setBroken(url)}
          className="absolute inset-0 size-full object-cover object-top"
        />
      )}
    </span>
  );
}
