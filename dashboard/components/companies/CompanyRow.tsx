"use client";

import ItemRow from "@/components/lists/ItemRow";
import { deleteCompany } from "@/lib/actions/companies";
import { projectCountText } from "@/lib/projectCountText";
import type { CompanyWithCount } from "@/lib/types";
import EditCompany from "./EditCompany";

export default function CompanyRow({ company }: { company: CompanyWithCount }) {
  const { id, name, projectCount } = company;
  return (
    <ItemRow
      name={name}
      detail={projectCountText(projectCount)}
      inUse={
        projectCount > 0
          ? "It still has projects, so it can't be deleted yet. Pick another company for them first."
          : undefined
      }
      remove={deleteCompany.bind(null, id)}
      edit={(close) => <EditCompany company={company} onClose={close} />}
    />
  );
}
