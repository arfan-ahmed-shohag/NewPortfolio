import Image from "next/image";
import type { CaseStudy } from "@/data/caseStudies";
import { cloudinaryView } from "@/lib/cloudinary";

type ProjectShotProps = {
  study: CaseStudy;
  sizes: string;
  /** a second picture fades in while the surrounding `group` is hovered (`.shot-second`) */
  swap?: boolean;
  /** first image on the page */
  preload?: boolean;
};

/** The top of the project's homepage in a plain frame. */
export default function ProjectShot({
  study,
  sizes,
  swap = false,
  preload = false,
}: ProjectShotProps) {
  const { image, views, title } = study;
  const size = { width: 1600, height: 1000, sizes };

  return (
    // overflow-clip, not hidden: a hidden box would become the scroll timeline of its picture
    <div className="relative overflow-clip rounded-xl border border-border bg-surface">
      <Image
        {...size}
        src={cloudinaryView(image, views[0])}
        alt={`Homepage of ${title.split(", ")[0]}`}
        preload={preload}
        className="aspect-[8/5] w-full object-cover object-top"
      />
      {swap && (
        <Image
          {...size}
          src={cloudinaryView(image, views[1])}
          alt=""
          className="shot-second absolute inset-0 size-full object-cover object-top"
        />
      )}
    </div>
  );
}
