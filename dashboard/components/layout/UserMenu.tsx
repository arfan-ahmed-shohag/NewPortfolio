import { FaArrowRightFromBracket } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import { logout } from "@/lib/actions/auth";
import { getUser } from "@/lib/api";

/** Who is signed in, and the way out. Only the button on small screens. */
export default async function UserMenu() {
  const user = await getUser();
  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
  return (
    <div className="lg:rounded-box lg:border lg:border-border lg:bg-background/60 lg:p-3">
      <div className="mb-3 hidden items-center gap-3 lg:flex">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent text-sm font-bold text-background"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-[13px] text-muted">{user.email}</p>
        </div>
      </div>
      <form action={logout}>
        <Button
          type="submit"
          variant="ghost"
          aria-label="Sign out"
          className="w-full max-lg:px-3"
        >
          <FaArrowRightFromBracket aria-hidden className="size-4" />
          <span className="max-sm:sr-only">Sign out</span>
        </Button>
      </form>
    </div>
  );
}
