import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import FactList from "@/components/ui/FactList";
import { experience, site, trackRecord } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

const current = experience[0];
const first = experience[experience.length - 1];

const facts = [
  { label: "Company", value: `${current.company}, ${current.type.toLowerCase()}` },
  { label: "Current role", value: `${current.role}, since ${formatMonthYear(current.start)}` },
  { label: "Started as", value: `${first.role}, ${formatMonthYear(first.start)}` },
  { label: trackRecord[0].title, value: trackRecord[0].value ?? "" },
];

/** Top of the Experience page: the short version, then the facts. */
export default function ExperienceHeader() {
  return (
    <PageHeader
      label="Experience"
      title={
        <>
          From a remote team <Em>to client work on-site.</Em>
        </>
      }
      text={`${site.bio.long} This page shows what I did in each role and the projects that came out of it.`}
    >
      {site.resume && (
        <Button href={site.resume} variant="ghost" download>
          Download CV
        </Button>
      )}
      <div className="w-full pt-8">
        <FactList facts={facts} />
      </div>
    </PageHeader>
  );
}
