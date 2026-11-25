function Emphasis({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif text-[44px] font-normal italic leading-none text-accent md:text-[56px] lg:text-[76px]">
      {children}
    </span>
  );
}

export default function HeroHeadline() {
  return (
    <h1 className="font-display text-[36px] font-semibold leading-[1.1] tracking-tight md:text-[48px] lg:text-[64px]">
      From <Emphasis>Idea</Emphasis> to Scale &ndash; I&nbsp;Build the Web You{" "}
      <Emphasis>Imagine</Emphasis>
    </h1>
  );
}
