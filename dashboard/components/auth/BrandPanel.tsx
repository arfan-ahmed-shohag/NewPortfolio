import { FaFolderOpen, FaPenRuler, FaTags } from "react-icons/fa6";
import Logo from "@/components/layout/Logo";

const points = [
  {
    icon: FaFolderOpen,
    title: "Projects",
    text: "Add a case study once: story, stack, links and screenshots.",
  },
  {
    icon: FaTags,
    title: "Categories",
    text: "Group the work so visitors find what they need.",
  },
  {
    icon: FaPenRuler,
    title: "Drafts first",
    text: "Nothing is public until you publish it.",
  },
];

/** What the dashboard is for, next to the sign-in form on large screens. */
export default function BrandPanel() {
  return (
    <aside className="relative isolate hidden flex-col justify-center border-r border-border bg-surface/60 px-12 py-14 lg:flex xl:px-20">
      <div aria-hidden className="brand-glow absolute inset-0 -z-10" />
      <div className="max-w-md">
        <Logo />
        <p className="mt-10 text-4xl leading-tight font-semibold tracking-tight">
          Write. Publish.{" "}
          <span className="font-serif text-[1.15em] font-normal text-accent italic">
            Get hired.
          </span>
        </p>
        <p className="mt-4 text-muted">
          One place to manage the work on your portfolio.
        </p>
        <ul className="mt-10 grid gap-6">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-box border border-accent/25 bg-accent/10 text-accent">
                <Icon aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-[15px] text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
