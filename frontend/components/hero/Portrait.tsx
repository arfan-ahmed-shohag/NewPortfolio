import Image from "next/image";
import { experience, site } from "@/data/site";

/** The photo (a cut-out without background) on a deep teal studio backdrop. */
export default function Portrait() {
  return (
    <div className="portrait-backdrop relative aspect-square overflow-hidden rounded-xl sm:aspect-[5/4] lg:aspect-[5/6]">
      <Image
        src={site.photo}
        alt={`Portrait of ${site.name}`}
        fill
        preload
        sizes="(min-width: 1200px) 480px, (min-width: 1024px) 42vw, 100vw"
        className="object-contain object-bottom lg:object-cover lg:object-[52%_100%] lg:pt-14"
      />
      <p className="absolute bottom-5 left-5 rounded-lg bg-background px-4 py-2.5 text-[14px]">
        Currently at <span className="font-semibold">{experience[0].company}</span>
      </p>
    </div>
  );
}
