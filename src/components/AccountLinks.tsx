import Link from "next/link";
import { Suspense } from "react";
import { UserRound } from "lucide-react";
import { getCurrentUser } from "@/lib/server/auth";
import { logOut } from "@/lib/actions/auth";

/** "Log in | Sign up", or the signed-in person's links. Streams in, so pages stay static. */
export function AccountLinks({ variant }: { variant: "bar" | "menu" }) {
  return (
    <Suspense fallback={<Links variant={variant} user={null} />}>
      <Resolved variant={variant} />
    </Suspense>
  );
}

async function Resolved({ variant }: { variant: "bar" | "menu" }) {
  const user = await getCurrentUser().catch(() => null);
  return <Links variant={variant} user={user ? { name: user.name, role: user.role } : null} />;
}

function Links({ variant, user }: { variant: "bar" | "menu"; user: { name: string; role: string } | null }) {
  const home = user?.role === "admin" ? "/admin" : "/portal";
  if (variant === "bar") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <UserRound className="h-3.5 w-3.5" aria-hidden />
        {user ? (
          <>
            <Link href={home} className="hover:text-lime">
              {user.role === "admin" ? "Admin" : "My portal"}
            </Link>
            <span aria-hidden className="text-paper/40">|</span>
            <form action={logOut} className="inline">
              <button type="submit" className="hover:text-lime">Log out</button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:text-lime">Log in</Link>
            <span aria-hidden className="text-paper/40">|</span>
            <Link href="/register" className="hover:text-lime">Sign up</Link>
          </>
        )}
      </span>
    );
  }
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {user ? (
        <>
          <Link href={home} className="rounded-full bg-paper px-6 py-3 font-semibold text-forest">
            {user.role === "admin" ? "Admin" : "My portal"}
          </Link>
          <form action={logOut}>
            <button type="submit" className="rounded-full border-2 border-paper/40 px-6 py-3 font-semibold text-paper">
              Log out
            </button>
          </form>
        </>
      ) : (
        <>
          <Link href="/login" className="rounded-full bg-paper px-6 py-3 font-semibold text-forest">Log in</Link>
          <Link href="/register" className="rounded-full border-2 border-paper/40 px-6 py-3 font-semibold text-paper">Sign up</Link>
        </>
      )}
    </div>
  );
}
