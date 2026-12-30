import { FaLocationDot } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Eyebrow from "@/components/ui/Eyebrow";
import { site } from "@/data/site";
import Portrait from "./Portrait";
import TrackRecord from "./TrackRecord";

export default function Hero() {
  return (
    <>
      <section id="home">
        <Container className="grid items-center gap-12 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-16">
          <div className="flex flex-col items-start gap-7">
            <Eyebrow>{site.title}</Eyebrow>
            <h1 className="heading-hero text-balance">
              I build web products from <Em>database to browser.</Em>
            </h1>
            <p className="description max-w-lg text-muted">{site.bio.short}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/projects">See case studies</Button>
              <Button href="/about#experience" variant="ghost">
                My experience
              </Button>
            </div>
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-muted">
              <FaLocationDot aria-hidden className="size-3.5 text-accent" />
              {site.location}
              <span aria-hidden className="max-sm:hidden">·</span>
              {site.availability}
            </p>
          </div>
          <Portrait />
        </Container>
      </section>
      <TrackRecord />
    </>
  );
}
