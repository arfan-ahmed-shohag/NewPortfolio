import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowRight } from "react-icons/fa6";

type StatCardProps = {
  href: string;
  icon: IconType;
  value: number;
  label: string;
  text: string;
};

export default function StatCard({
  href,
  icon: Icon,
  value,
  label,
  text,
}: StatCardProps) {
  return (
    <li>
      <Link
        href={href}
        className="group panel block h-full p-5 transition duration-200 hover:-translate-y-1 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span className="flex items-start justify-between">
          <span className="flex size-11 items-center justify-center rounded-box bg-accent/10 text-accent">
            <Icon aria-hidden className="size-5" />
          </span>
          <FaArrowRight
            aria-hidden
            className="mt-1 size-3.5 text-muted transition group-hover:translate-x-1 group-hover:text-accent"
          />
        </span>
        <span className="mt-4 block text-3xl font-semibold">{value}</span>
        <span className="mt-0.5 block font-semibold">{label}</span>
        <span className="mt-1 block text-sm text-muted">{text}</span>
      </Link>
    </li>
  );
}
