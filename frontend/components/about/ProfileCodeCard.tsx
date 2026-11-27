import GlassCard from "@/components/ui/GlassCard";
import { education, experience, site } from "@/data/site";

const current = experience.find((e) => e.end === null);

/** Object fields shown in the snippet; values come from data/site.ts. */
const fields: { key: string; value: string | string[] }[] = [
  { key: "name", value: site.name },
  { key: "role", value: site.title },
  { key: "location", value: site.location },
  { key: "currently", value: current?.company ?? "Open to work" },
  { key: "focus", value: ["MERN", "Next.js", "WordPress", "Webflow"] },
  { key: "education", value: "B.Sc. in CSE" },
  { key: "university", value: education[0].school },
];

const Str = ({ children }: { children: string }) => (
  <span className="text-foreground">&quot;{children}&quot;</span>
);

/** A code-editor window that introduces the developer as a TypeScript object. */
export default function ProfileCodeCard() {
  return (
    <GlassCard padded={false}>
      {/* window bar */}
      <div className="relative flex items-center gap-2 border-b border-foreground/10 bg-surface/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-accent/70" />
        <span className="size-2.5 rounded-full bg-foreground/20" />
        <span className="size-2.5 rounded-full bg-foreground/20" />
        <span className="ml-2 font-mono text-[13px] text-muted">developer.ts</span>
      </div>

      <div className="relative overflow-x-auto p-5 font-mono text-[13px] leading-7 text-muted sm:p-6 sm:text-[14px]">
        <p>
          <span className="text-accent">const</span> developer = {"{"}
        </p>
        {fields.map(({ key, value }) => (
          <p key={key} className="break-words pl-5">
            <span className="text-accent">{key}</span>:{" "}
            {Array.isArray(value) ? (
              <>
                [
                {value.map((v, i) => (
                  <span key={v}>
                    {i > 0 && ", "}
                    <Str>{v}</Str>
                  </span>
                ))}
                ]
              </>
            ) : (
              <Str>{value}</Str>
            )}
            ,
          </p>
        ))}
        <p>{"};"}</p>
      </div>
    </GlassCard>
  );
}
