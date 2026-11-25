import type { IconType } from "react-icons";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";

export type Social = { label: string; href: string; Icon: IconType };

/** Single source for the social links used by the hero rail and the footer. */
export const socials: Social[] = [
  { label: "GitHub", href: site.social.github, Icon: FaGithub },
  { label: "LinkedIn", href: site.social.linkedin, Icon: FaLinkedinIn },
  { label: "Facebook", href: site.social.facebook, Icon: FaFacebookF },
  {
    label: "WhatsApp",
    href: `https://wa.me/${site.contact.whatsapp}`,
    Icon: FaWhatsapp,
  },
];
