import { Suspense } from "react";
import { FaBuilding } from "react-icons/fa6";
import AddItem from "@/components/lists/AddItem";
import Drawer from "@/components/ui/Drawer";
import { createCompany } from "@/lib/actions/companies";
import { getCompanies } from "@/lib/api";
import CompanyRow from "./CompanyRow";

async function CompanyList() {
  const companies = await getCompanies();
  if (companies.length === 0) {
    return <p className="text-muted">No companies yet. Add the first one.</p>;
  }
  return (
    <ul className="divide-y divide-border rounded-box border border-border bg-background/50">
      {companies.map((company) => (
        <CompanyRow key={company.id} company={company} />
      ))}
    </ul>
  );
}

/** The companies a project can be given in its form. */
export default function CompaniesDrawer() {
  return (
    <Drawer
      title="Companies"
      text="Where the projects were built. Pick one in the project form."
      trigger={
        <>
          <FaBuilding aria-hidden className="size-3.5" />
          Companies
        </>
      }
    >
      <AddItem
        label="New company"
        placeholder="e.g. Exprovia"
        maxLength={100}
        action={createCompany}
      />
      <h3 className="eyebrow mt-8 mb-3">All companies</h3>
      <Suspense fallback={<div aria-hidden className="skeleton h-36" />}>
        <CompanyList />
      </Suspense>
    </Drawer>
  );
}
