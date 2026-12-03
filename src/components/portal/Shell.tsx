import { Suspense, type ReactNode } from "react";
import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/server/auth";
import { logOut } from "@/lib/actions/auth";
import { SideNav, SideNavLinks, type NavItem } from "./SideNav";

/** Layout for signed-in areas: navigation on the left, the page on the right. */
export function Shell({ title, items, children }: { title: string; items: NavItem[]; children: ReactNode }) {
  return (
    // minmax(0, 1fr) lets the column shrink to the screen, so wide tables scroll inside it on phones.
    <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-8 py-8 md:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <p className="display mb-3 hidden text-2xl text-forest lg:block">{title}</p>
        <Suspense fallback={<SideNavLinks items={items} label={title} pathname="" />}>
          <SideNav items={items} label={title} />
        </Suspense>
        <div className="mt-6 hidden border-t border-line pt-5 lg:block">
          <Suspense fallback={<p className="h-10" />}>
            <SignedInAs />
          </Suspense>
          <form action={logOut} className="mt-3">
            <button type="submit" className="inline-flex items-center gap-2 font-semibold text-forest hover:text-leaf">
              <LogOut className="h-4 w-4" aria-hidden /> Log out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

async function SignedInAs() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <p className="text-sm text-stone">
      Signed in as
      <span className="block font-semibold break-all text-forest">{user.name}</span>
      <span className="block break-all">{user.email}</span>
    </p>
  );
}

export function PageTitle({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="display text-[clamp(2.4rem,5vw,3.8rem)] text-forest">{title}</h1>
        {intro ? <div className="mt-2 max-w-[62ch] text-stone">{intro}</div> : null}
      </div>
      {children ? <div className="flex flex-wrap gap-3">{children}</div> : null}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8 ${className}`}>{children}</section>;
}

export function Loading({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{label}</span>
      <div className="h-12 w-2/3 animate-pulse rounded-xl bg-line/60" />
      <div className="h-40 animate-pulse rounded-[1.5rem] bg-line/40" />
      <div className="h-40 animate-pulse rounded-[1.5rem] bg-line/40" />
    </div>
  );
}
