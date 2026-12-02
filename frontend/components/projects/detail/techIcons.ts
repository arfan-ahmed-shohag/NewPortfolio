import type { IconType } from "react-icons";
import {
  FaCode } from "react-icons/fa6";
import {
  SiDocker,
  SiCalendly,
  SiCloudways,
  SiElementor,
  SiExpress,
  SiFramer,
  SiGofundme,
  SiGoogleforms,
  SiGsap,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiWebflow,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";

/** icon per name used in a project's `stack` */
const icons: Record<string, IconType> = {
  Calendly: SiCalendly,
  Cloudways: SiCloudways,
  "Framer Motion": SiFramer,
  GoFundMe: SiGofundme,
  "Google Forms": SiGoogleforms,
  GSAP: SiGsap,
  "Hello Elementor": SiElementor,
  "Node.js": SiNodedotjs,
  Stripe: SiStripe,
  "Three.js": SiThreedotjs,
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
