import type { IconType } from "react-icons";
import { FaGaugeHigh, FaLayerGroup, FaPenToSquare } from "react-icons/fa6";
import type { Service } from "@/data/site";

export const serviceIcons: Record<Service["id"], IconType> = {
  fullstack: FaLayerGroup,
  cms: FaPenToSquare,
  performance: FaGaugeHigh,
};
