import type { IconType } from "react-icons";
import { FaGaugeHigh, FaLayerGroup, FaWebflow, FaWordpressSimple } from "react-icons/fa6";
import type { Service } from "@/data/site";

export const serviceIcons: Record<Service["id"], IconType> = {
  fullstack: FaLayerGroup,
  wordpress: FaWordpressSimple,
  webflow: FaWebflow,
  performance: FaGaugeHigh,
};
