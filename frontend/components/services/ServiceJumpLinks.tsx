import { FaArrowDown } from "react-icons/fa6";
import { services } from "@/data/site";

/** Services page: links down to each service. */
export default function ServiceJumpLinks() {
  return (
    <nav aria-label="Services on this page">
      <ul className="flex flex-wrap gap-x-8 gap-y-1 pt-2 text-[16px] font-medium">
        {services.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="inline-flex min-h-11 items-center gap-2.5 transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              {title}
              <FaArrowDown aria-hidden className="size-3 text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
