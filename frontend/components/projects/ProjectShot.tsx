import Image from "next/image";
import type { CaseStudy } from "@/data/caseStudies";
import { cloudinaryTopCrop } from "@/lib/cloudinary";

type ProjectShotProps = {
  study: CaseStudy;
  sizes: string;
  /** first image on the page */
  preload?: boolean;
};

/** The top of the project's homepage in a plain frame. */
export default function ProjectShot({ study, sizes, preload = false }: ProjectShotProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <Image
        src={cloudinaryTopCrop(study.image, "8:5", 1600) ?? study.image}
        alt={`Homepage of ${study.title.split(", ")[0]}`}
        width={1600}
        height={1000}
        sizes={sizes}
        preload={preload}
        className="aspect-[8/5] w-full object-cover object-top"
      />
    </div>
  );
}
