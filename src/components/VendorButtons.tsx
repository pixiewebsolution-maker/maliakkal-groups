import { Suspense } from "react";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { ButtonLink } from "./Button";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { getCurrentUser, safeNext } from "@/lib/server/auth";
import { canApply } from "@/lib/server/data";

/**
 * The "Register as a vendor / Log in" buttons on the tender pages. Someone who is
 * already signed in gets links into their portal instead, so they aren't asked to
 * log in again. Streams in, so the pages stay static for everyone else.
 */
export function VendorButtons({ page }: { page: "portal" | "tenders" }) {
  return (
    <Suspense fallback={<Guest />}>
      <Resolved page={page} />
    </Suspense>
  );
}

function Guest() {
  return (
    <>
      <ButtonLink href="/register">Register as a vendor</ButtonLink>
      <ButtonLink href="/login" variant="outline">Log in</ButtonLink>
    </>
  );
}

async function Resolved({ page }: { page: "portal" | "tenders" }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return <Guest />;
  if (user.role === "admin") {
    return (
      <>
        <ButtonLink href="/admin">Go to admin</ButtonLink>
        <ButtonLink href="/admin/tenders" variant="outline">Manage tenders</ButtonLink>
      </>
    );
  }
  const profile = await db.query.profiles.findFirst({ where: eq(profiles.userId, user.id), columns: { status: true } });
  if (!canApply(profile?.status ?? "draft")) {
    return (
      <>
        <ButtonLink href="/portal/registration">Finish my registration</ButtonLink>
        <ButtonLink href="/portal" variant="outline">My portal</ButtonLink>
      </>
    );
  }
  return page === "tenders" ? (
    <>
      <ButtonLink href="/portal">My portal</ButtonLink>
      <ButtonLink href="/portal/applications" variant="outline">My applications</ButtonLink>
    </>
  ) : (
    <>
      <ButtonLink href="/tenders">See open tenders</ButtonLink>
      <ButtonLink href="/portal" variant="outline">My portal</ButtonLink>
    </>
  );
}

/** On the login and sign-up pages: someone already signed in goes straight on. */
export function RedirectIfSignedIn({ next }: { next?: Promise<string | undefined> }) {
  return (
    <Suspense fallback={null}>
      <SignedInRedirect next={next} />
    </Suspense>
  );
}

async function SignedInRedirect({ next }: { next?: Promise<string | undefined> }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return null;
  const home = user.role === "admin" ? "/admin" : "/portal";
  redirect(safeNext(await next, home));
}
