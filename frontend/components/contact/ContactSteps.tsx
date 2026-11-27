import type { IconType } from "react-icons";
import { FaComments, FaPaperPlane, FaRocket } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import GlassCard from "@/components/ui/GlassCard";

const steps: { Icon: IconType; title: string; text: string }[] = [
  {
    Icon: FaPaperPlane,
    title: "Send your message",
    text: "Tell me about your project, role or idea using the form or WhatsApp.",
  },
  {
    Icon: FaComments,
    title: "We talk it through",
    text: "We discuss the goals, scope and timeline so everything is clear.",
  },
  {
    Icon: FaRocket,
    title: "We start building",
    text: "I plan the work and keep you updated until it is live.",
  },
];

/** "What happens next" cards on the right side of the contact hero. */
export default function ContactSteps() {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map(({ Icon, title, text }, i) => (
        <li key={title} className="contents">
          <GlassCard
            padded={false}
            glowDelay={`-${i * 2.3}s`}
            className="flex-row! items-center gap-4 p-4 sm:p-5"
          >
            <ToolTile Icon={Icon} accent={i === 0} className="relative w-12 shrink-0 sm:w-14" />
            <div className="relative flex min-w-0 flex-1 flex-col gap-1">
              <h2 className="font-display text-[18px] font-semibold leading-tight">{title}</h2>
              <p className="text-[14px] leading-snug text-muted">{text}</p>
            </div>
            <span className="relative font-display text-[32px] font-semibold leading-none text-foreground/10">
              {String(i + 1).padStart(2, "0")}
            </span>
          </GlassCard>
        </li>
      ))}
    </ol>
  );
}
