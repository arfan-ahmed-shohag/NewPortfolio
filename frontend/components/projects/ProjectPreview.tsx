import Image, { getImageProps } from "next/image";
import type { Project } from "@/lib/projects";
import { cloudinaryScaled, cloudinaryTopCrop } from "@/lib/cloudinary";
import { categoryIcon } from "./categoryIcon";
import ProjectPlaceholder from "./ProjectPlaceholder";
import ShotWindow from "./ShotWindow";

/** pixels per second */
const CARD_SPEED = 160;

/** a card is at most ~640px wide (two columns in the 1440px container) */
const SIZES = "(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw";
/** widths of the full-page screenshot: never more than a card needs on a 1.5x screen */
const FULL_WIDTHS = [640, 960];
const IMAGE_CLASS = "h-auto min-h-full w-full object-cover object-top";

/**
 * Mouse devices get the full-page screenshot (it scrolls on hover), scaled down to the
 * card's size; touch devices only the top of it, cropped to the card's 5:4 window, which
 * is all they ever show.
 */
function Screenshot({ src, alt }: { src: string; alt: string }) {
  const top = cloudinaryTopCrop(src, "5:4", 1000);
  if (!top) {
    return (
      <Image src={src} alt={alt} width={1440} height={2400} unoptimized className={IMAGE_CLASS} />
    );
  }

  const full = FULL_WIDTHS.map((w) => `${cloudinaryScaled(src, w)} ${w}w`).join(", ");
  const { props } = getImageProps({ src: top, alt, width: 1000, height: 800, sizes: SIZES });

  return (
    <picture>
      <source media="(hover: hover) and (pointer: fine)" srcSet={full} sizes={SIZES} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- built by getImageProps (art direction), alt is in props */}
      <img {...props} className={IMAGE_CLASS} />
    </picture>
  );
}

type ProjectPreviewProps = {
  project: Pick<Project, "title" | "category" | "image">;
  className?: string;
};

/**
 * Screenshot window that slowly scrolls from the top to the bottom of the page while the
 * surrounding card (`group`) is hovered. Use a TALL full-page screenshot as `image`.
 * Falls back to a placeholder page until `image` is set.
 */
export default function ProjectPreview({ project, className = "" }: ProjectPreviewProps) {
  return (
    <div className={`relative aspect-[5/4] w-full overflow-hidden bg-background ${className}`}>
      {project.image ? (
        <ShotWindow speed={CARD_SPEED} className="shot-card absolute inset-0">
          <Screenshot src={project.image} alt={`${project.title} screenshot`} />
        </ShotWindow>
      ) : (
        <ProjectPlaceholder Icon={categoryIcon(project.category)} />
      )}
    </div>
  );
}
