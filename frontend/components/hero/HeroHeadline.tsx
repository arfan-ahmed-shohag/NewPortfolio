function Emphasis({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif text-[1.12em] font-normal italic text-accent">
      {children}
    </span>
  );
}

export default function HeroHeadline() {
  return (
    <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
      From <Emphasis>Idea</Emphasis> to Scale &ndash; I&nbsp;Build the Web You{" "}
      <Emphasis>Imagine</Emphasis>
    </h1>
  );
}
