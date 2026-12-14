import type { IconType } from "react-icons";
import { FaLaptopCode } from "react-icons/fa6";
import { SiWebflow, SiWordpress } from "react-icons/si";

/** icon per category name; add new categories here */
const icons: Record<string, IconType> = {
  "Full Stack": FaLaptopCode,
  WordPress: SiWordpress,
  Webflow: SiWebflow,
};

export const categoryIcon = (name: string) => icons[name] ?? FaLaptopCode;
