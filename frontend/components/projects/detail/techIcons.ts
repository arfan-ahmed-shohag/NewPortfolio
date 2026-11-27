import type { IconType } from "react-icons";
import { FaCode } from "react-icons/fa6";
import {
  SiDocker,
  SiElementor,
  SiExpress,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiWebflow,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";

/** icon per name used in a project's `stack` */
const icons: Record<string, IconType> = {
  Docker: SiDocker,
  "Elementor Pro": SiElementor,
  Express: SiExpress,
  NestJS: SiNestjs,
  "Next.js": SiNextdotjs,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  React: SiReact,
  Supabase: SiSupabase,
  "Tailwind CSS": SiTailwindcss,
  TypeScript: SiTypescript,
  Webflow: SiWebflow,
  WooCommerce: SiWoocommerce,
  WordPress: SiWordpress,
};

export const techIcon = (name: string) => icons[name] ?? FaCode;
