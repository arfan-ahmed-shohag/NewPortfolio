import type { IconType } from "react-icons";
import { FaLaptopCode } from "react-icons/fa6";
import { SiWebflow, SiWordpress } from "react-icons/si";
import type { ProjectCategory } from "@/data/projects";

export const categoryIcon: Record<ProjectCategory, IconType> = {
  "Full Stack": FaLaptopCode,
  WordPress: SiWordpress,
  Webflow: SiWebflow,
};
