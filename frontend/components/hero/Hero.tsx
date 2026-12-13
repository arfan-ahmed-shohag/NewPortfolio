import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import { site } from "@/data/site";
import AvailabilityBadge from "./AvailabilityBadge";
import HeroHeadline from "./HeroHeadline";
import HeroPortrait from "./HeroPortrait";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden"
    >
      <HeroBackdrop />

      <Container className="grid items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="flex flex-col items-start gap-7">
          <div className="animate-fade-up" style={{ "--delay": "0.05s" } as React.CSSProperties}>
            <AvailabilityBadge />
          </div>

          <div className="animate-fade-up" style={{ "--delay": "0.15s" } as React.CSSProperties}>
            <HeroHeadline />
          </div>

          <p
            className="animate-fade-up description max-w-xl text-muted"
            style={{ "--delay": "0.25s" } as React.CSSProperties}
          >
            Full Stack Developer working with MERN, Next.js, WordPress and
            Webflow. Based in Dhaka, Bangladesh.
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3"
            style={{ "--delay": "0.35s" } as React.CSSProperties}
          >
            <Button href="/projects">View Projects</Button>
            <Button href={site.resume} variant="ghost" arrow={false} download>
              Download CV
            </Button>
          </div>

          <div className="animate-fade-up mt-2" style={{ "--delay": "0.45s" } as React.CSSProperties}>
            <HeroStats />
          </div>
        </div>

        {/* the portrait is the LCP image: it only rises, never starts invisible */}
        <div className="animate-rise" style={{ "--delay": "0.3s" } as React.CSSProperties}>
          <HeroPortrait />
        </div>
      </Container>
    </section>
  );
}
