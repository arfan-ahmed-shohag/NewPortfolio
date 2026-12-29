import { FaPlus } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { faqs } from "@/data/site";

/** Questions as native <details>; the shared name keeps only one open. */
export default function Faq() {
  return (
    <section id="faq" className="section-y bg-surface">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeader stacked label="FAQ" title="Before" accent="we start." />
        <div>
          {faqs.map(({ question, answer }) => (
            <details key={question} name="faq" className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                {question}
                <FaPlus
                  aria-hidden
                  className="size-3.5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
