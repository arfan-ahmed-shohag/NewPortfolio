import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";

/** Floating WhatsApp shortcut pinned to the bottom-right corner of every page. */
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-accent text-background shadow-[0_8px_28px_-6px_var(--accent)] transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:bottom-6 sm:right-6"
    >
      {/* soft pulse to draw the eye */}
      <span
        aria-hidden
        className="absolute inset-0 animate-ping rounded-full bg-accent opacity-25 [animation-duration:2.4s] motion-reduce:hidden"
      />
      <FaWhatsapp className="relative size-7" />

      {/* label on hover (desktop) */}
      <span
        aria-hidden
        className="glass pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
