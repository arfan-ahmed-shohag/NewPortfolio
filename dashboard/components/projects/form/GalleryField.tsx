"use client";

import { FaPlus, FaXmark } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import type { GalleryImage } from "@/lib/types";
import Cover from "../Cover";
import { useField } from "./FormContext";

type GalleryFieldProps = {
  value: GalleryImage[];
  onChange: (images: GalleryImage[]) => void;
};

/** Screenshots of single pages, each with a name and a link. */
export default function GalleryField({ value, onChange }: GalleryFieldProps) {
  const { error } = useField("gallery");

  const change = (index: number, part: Partial<GalleryImage>) =>
    onChange(
      value.map((image, i) => (i === index ? { ...image, ...part } : image)),
    );

  return (
    <div className="grid gap-4">
      {error && (
        <p
          role="alert"
          data-field-error
          tabIndex={-1}
          className="text-sm text-danger outline-none"
        >
          {error}
        </p>
      )}
      {value.length > 0 && (
        <ul className="grid gap-4">
          {value.map((image, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="hidden h-[86px] w-[86px] shrink-0 sm:block">
                <Cover url={image.url || null} width={86} height={86} />
              </span>
              <div className="grid min-w-0 flex-1 gap-2">
                <input
                  aria-label={`Image ${index + 1}: name`}
                  placeholder="Name, e.g. Home page"
                  value={image.label}
                  maxLength={100}
                  required
                  onChange={(event) =>
                    change(index, { label: event.target.value })
                  }
                  className="control"
                />
                <input
                  type="url"
                  aria-label={`Image ${index + 1}: link`}
                  placeholder="https://…"
                  value={image.url}
                  required
                  onChange={(event) =>
                    change(index, { url: event.target.value })
                  }
                  className="control"
                />
              </div>
              <button
                type="button"
                aria-label={`Remove image ${index + 1}`}
                onClick={() => onChange(value.filter((_, i) => i !== index))}
                className="flex size-10 shrink-0 items-center justify-center rounded-lg text-muted hover:text-danger focus-visible:outline-2 focus-visible:outline-accent"
              >
                <FaXmark aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Button
        variant="ghost"
        className="justify-self-start"
        onClick={() => onChange([...value, { label: "", url: "" }])}
      >
        <FaPlus aria-hidden className="size-3" />
        Add image
      </Button>
    </div>
  );
}
