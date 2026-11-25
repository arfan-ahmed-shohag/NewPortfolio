import Button from "@/components/ui/Button";
import AvailabilityBadge from "./AvailabilityBadge";
import HeroHeadline from "./HeroHeadline";
import HeroPortrait from "./HeroPortrait";
import HeroStats from "./HeroStats";
import SocialRail from "./SocialRail";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden"
    >
      {/* background: top glow + masked dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,#1f6f6499,transparent_70%)]"
      />
      <div
        aria-hidden
        className="bg-dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <SocialRail />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pl-24">
        <div className="flex flex-col items-start gap-7">
          <div className="animate-fade-up" style={{ "--delay": "0.05s" } as React.CSSProperties}>
            <AvailabilityBadge />
          </div>

          <div className="animate-fade-up" style={{ "--delay": "0.15s" } as React.CSSProperties}>
            <HeroHeadline />
          </div>

          <p
            className="animate-fade-up max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ "--delay": "0.25s" } as React.CSSProperties}
          >
            Full Stack Developer working with MERN, Next.js, WordPress and
            Webflow. Based in Dhaka, Bangladesh.
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3"
            style={{ "--delay": "0.35s" } as React.CSSProperties}
          >
            <Button href="#projects">View Projects</Button>
            <Button href="/resume/arfan-ahmed-resume.pdf" variant="ghost" arrow={false} download>
              Download CV
            </Button>
          </div>

          <div className="animate-fade-up mt-2" style={{ "--delay": "0.45s" } as React.CSSProperties}>
            <HeroStats />
          </div>
        </div>

        <div className="animate-fade-up" style={{ "--delay": "0.3s" } as React.CSSProperties}>
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
