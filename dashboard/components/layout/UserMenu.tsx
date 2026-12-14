import { FaArrowRightFromBracket } from "react-icons/fa6";
import { logout } from "@/lib/actions/auth";
import { query } from "@/lib/api";
import type { User } from "@/lib/types";

export default async function UserMenu() {
  const user = await query<User>("/auth/me");
  return (
    <div className="flex items-center gap-3">
      <div className="hidden min-w-0 flex-1 sm:block">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="truncate text-[13px] text-muted">{user.email}</p>
      </div>
      <form action={logout}>
        <button
          type="submit"
          aria-label="Sign out"
          title="Sign out"
          className="flex size-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
        >
          <FaArrowRightFromBracket aria-hidden className="size-4" />
        </button>
      </form>
    </div>
  );
}
