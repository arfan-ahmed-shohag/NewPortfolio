import Image from "next/image";
import { site } from "@/data/site";
import CodeGlyph from "./CodeGlyph";
import ProfileCard from "./ProfileCard";

export default function HeroPortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[560px] flex-col items-center lg:max-w-none lg:items-end">
      {/* soft mint glow behind the head */}
      <div
        aria-hidden
        className="animate-float-glow absolute left-1/2 top-[8%] size-[75%] -translate-x-1/2 rounded-full bg-accent-deep/50 blur-[110px]"
      />

      {/* outlined </> mark */}
      <CodeGlyph className="absolute -right-6 top-[6%] w-[92%] text-accent/25 sm:-right-10" />

      <Image
        src={site.photo}
        alt={`Portrait of ${site.name}`}
        width={1305}
        height={1205}
        priority
        sizes="(min-width: 1024px) 720px, 90vw"
        className="relative z-10 h-auto w-full max-w-[600px] lg:-mr-12 lg:w-[112%] lg:max-w-none [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
      />

      {/* mobile: sits below the photo (never over the face); sm+: floats over the bottom-left */}
      <ProfileCard className="relative z-20 -mt-[37%] self-start sm:absolute sm:bottom-6 sm:left-0 sm:mt-0 lg:-left-8" />
    </div>
  );
}
