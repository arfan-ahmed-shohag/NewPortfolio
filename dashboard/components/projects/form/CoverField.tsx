"use client";

import { useState } from "react";
import Cover from "../Cover";
import { TextField } from "./fields";

/** Link to the cover screenshot, with a preview. */
export default function CoverField({ initial }: { initial: string }) {
  const [url, setUrl] = useState(initial);
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[180px_minmax(0,1fr)]">
      <span className="block aspect-[5/4] w-full max-w-[260px]">
        <Cover url={url.trim() || null} width={180} height={144} />
      </span>
      <TextField
        name="coverImageUrl"
        label="Cover image link"
        type="url"
        placeholder="https://res.cloudinary.com/…"
        hint="A tall screenshot of the whole page: it scrolls on the project card."
        value={url}
        onChange={(event) => setUrl(event.target.value)}
      />
    </div>
  );
}
