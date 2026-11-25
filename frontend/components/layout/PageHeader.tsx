import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";

type PageHeaderProps = {
  badge: string;
  /** use <Em> inside the title for the italic mint word */
  title: React.ReactNode;
  description?: string;
};

/** Italic serif mint word used inside headings. */
export function Em({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif font-normal normal-case italic text-accent">{children}</span>
  );
}

/** Top block of every inner page. Leaves room for the fixed navbar. */
export default function PageHeader({ badge, title, description }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden pb-6 pt-36 lg:pt-44">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_40%,transparent),transparent_72%)]"
      />
      <div
        aria-hidden
        className="bg-dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_20%,black,transparent)]"
      />

      <Container className="flex flex-col items-center gap-5 text-center">
        <SectionBadge>{badge}</SectionBadge>
        <h1 className="heading-section max-w-3xl uppercase">{title}</h1>
        {description && <p className="description max-w-2xl text-muted">{description}</p>}
      </Container>
    </section>
  );
}
