import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,color-mix(in_srgb,var(--accent-deep)_40%,transparent),transparent_72%)]"
      />
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-[96px] font-semibold leading-none text-accent/80 sm:text-[140px]">
          404
        </p>
        <h1 className="heading-section">
          Page{" "}
          <span className="font-serif font-normal italic text-accent">not found</span>
        </h1>
        <p className="description max-w-md text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="ghost">
            View projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
