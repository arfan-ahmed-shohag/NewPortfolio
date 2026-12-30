import Link from "next/link";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Eyebrow from "@/components/ui/Eyebrow";
import { trackRecord } from "@/data/site";

/** Key numbers and strengths as four cards under the hero; the first one is the main one. */
export default function TrackRecord() {
  return (
    <Container as="section" aria-labelledby="track-record" className="pb-(--section-y)">
      <h2 id="track-record">
        <Eyebrow>Track record</Eyebrow>
      </h2>
      <ul className="grid gap-4 pt-7 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr]">
        {trackRecord.map(({ value, title, accent, text, areas, link }, i) => (
          <li
            key={title}
            className={`flex flex-col items-start gap-4 rounded-xl border border-border p-6 sm:p-8 ${
              i === 0 ? "bg-surface" : ""
            }`}
          >
            {value && (
              <p className={`font-display leading-none ${i === 0 ? "text-[84px]" : "text-[60px]"}`}>
                {value}
              </p>
            )}
            <h3 className="heading-card">
              {title} {accent && <Em>{accent}</Em>}
            </h3>
            <p className="text-[16px] leading-relaxed text-muted">{text}</p>
            {areas && (
              <dl className="grid w-full gap-x-6 gap-y-4 pt-2 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                {areas.map(({ name, tools }) => (
                  <div key={name} className="border-t border-accent pt-3">
                    <dt className="text-[16px] font-semibold">{name}</dt>
                    <dd className="text-[14px] text-muted">{tools}</dd>
                  </div>
                ))}
              </dl>
            )}
            <Link
              href={link.href}
              className="mt-auto border-b border-accent pb-0.5 text-[15px] font-medium transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
