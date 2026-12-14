import Image from "next/image";
import type { Project } from "@/lib/projects";
import { cloudinaryScaled, cloudinaryTopCrop, isCloudinary } from "@/lib/cloudinary";
import CardShot from "./CardShot";
import { categoryIcon } from "./categoryIcon";
import ProjectPlaceholder from "./ProjectPlaceholder";
import ShotWindow from "./ShotWindow";

/** pixels per second */
const CARD_SPEED = 160;

/** a card is at most ~640px wide (two columns in the 1440px container) */
const SIZES = "(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw";
/** widths of the screenshots: never more than a card needs on a 1.5x screen */
const WIDTHS = [640, 960];
const IMAGE_CLASS = "h-auto min-h-full w-full object-cover object-top";

const srcSet = (scaled: (width: number) => string | null) =>
  WIDTHS.map((width) => `${scaled(width)} ${width}w`).join(", ");

/**
 * A card shows the top of the page, cropped to its 5:4 window (about 80KB). The whole page
 * (about 350KB, and five times the memory once decoded) only comes on hover.
 */
function Screenshot({ src, alt }: { src: string; alt: string }) {
  if (!isCloudinary(src)) {
    return (
      <ShotWindow speed={CARD_SPEED} className="shot-card absolute inset-0">
        <Image src={src} alt={alt} width={1440} height={2400} unoptimized className={IMAGE_CLASS} />
      </ShotWindow>
    );
  }

  return (
    <CardShot
      full={srcSet((width) => cloudinaryScaled(src, width))}
      sizes={SIZES}
      speed={CARD_SPEED}
      className={IMAGE_CLASS}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary crops and sizes it */}
      <img
        src={cloudinaryTopCrop(src, "5:4", WIDTHS[1]) ?? src}
        srcSet={srcSet((width) => cloudinaryTopCrop(src, "5:4", width))}
        sizes={SIZES}
        alt={alt}
        width={960}
        height={768}
        loading="lazy"
        decoding="async"
        className={IMAGE_CLASS}
      />
    </CardShot>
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
        <Screenshot src={project.image} alt={`${project.title} screenshot`} />
      ) : (
        <ProjectPlaceholder Icon={categoryIcon(project.category)} />
      )}
    </div>
  );
}
