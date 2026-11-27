import { FaArrowDown, FaWhatsapp } from "react-icons/fa6";
import SplitHero, { HeroAccent } from "@/components/layout/SplitHero";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/data/site";
import ContactSteps from "./ContactSteps";

export default function ContactHero() {
  return (
    <SplitHero
      badge="Contact"
      title={
        <>
          Have an idea? <HeroAccent>Let&apos;s talk</HeroAccent>
        </>
      }
      description="Have a project in mind or need a developer for your team? Send a message and I'll get back to you."
      points={["Freelance projects", "Remote roles", "Collaborations"]}
      actions={
        <>
          <a href="#contact-form" className={buttonClasses("primary", "md")}>
            Send a message
            <FaArrowDown className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <a
            href={`https://wa.me/${site.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("ghost", "md")}
          >
            <FaWhatsapp className="size-4" />
            WhatsApp me
          </a>
        </>
      }
      aside={<ContactSteps />}
    />
  );
}
