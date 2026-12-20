import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { StageTracker } from "@/components/StageTracker";
import { canApply, getMyApplications, getMyRegistration, getMyUpdates, getOpenTenders } from "@/lib/server/data";
import { REPLY_DAYS, contactWays, formatDate, formatDateTime, productCategories, registrationStatuses } from "@/lib/portal";

export const metadata: Metadata = { title: "Dashboard" };

export default function PortalHome({ searchParams }: PageProps<"/portal">) {
  return (
    <Suspense fallback={<Loading />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/portal">["searchParams"] }) {
  await connection(); // per request: the build must never query the database
  const [{ user, profile }, apps, updates, tenders, sp] = await Promise.all([
    getMyRegistration(),
    getMyApplications(),
    getMyUpdates(8),
    getOpenTenders(),
    searchParams,
  ]);
  const status = profile?.status ?? "draft";
  const info = registrationStatuses[status];

  return (
    <>
      <PageTitle title={`Hello, ${user.name.split(" ")[0]}`} intro="Your registration, tenders and applications in one place." />

      {sp.submitted ? (
        <div role="status" className="mb-6 flex gap-3 rounded-[1.5rem] bg-lime/40 p-6 text-forest">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
          <div>
            <p className="text-lg font-semibold">Registration submitted. Your number is {profile?.registrationNo}.</p>
            <p>
              We&apos;ll contact you within {REPLY_DAYS} days by {contactWays(profile?.preferredContact ?? [])}. We&apos;ve
              also emailed you a copy.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="display text-3xl text-forest">Vendor registration</h2>
            <StatusBadge kind="registration" status={status} />
          </div>
          {profile?.registrationNo ? <p className="mt-2 text-stone">Registration number {profile.registrationNo}</p> : null}
          <div className="mt-5">
            <StageTracker kind="registration" status={status} />
          </div>
          {status === "rejected" ? <p className="mt-3 text-forest">{info?.text}</p> : null}
          {profile?.reviewNote && (status === "needs_changes" || status === "rejected") ? (
            <p className="mt-3 rounded-xl bg-saffron/10 p-4 whitespace-pre-line text-forest">{profile.reviewNote}</p>
          ) : null}
          {status === "submitted" && profile?.submittedAt ? (
            <p className="mt-2 text-sm text-stone">Submitted {formatDateTime(profile.submittedAt)}.</p>
          ) : null}
          <div className="mt-6">
            <ButtonLink href="/portal/registration" variant={status === "draft" || status === "needs_changes" ? "primary" : "outline"}>
              {status === "draft" ? "Continue registration" : status === "needs_changes" ? "Update registration" : "View registration"}
            </ButtonLink>
          </div>
        </Card>

        <Card>
          <h2 className="display text-3xl text-forest">Updates</h2>
          {updates.length ? (
            <ol className="mt-4 space-y-4">
              {updates.map((u) => (
                <li key={u.id} className="border-l-2 border-leaf pl-4">
                  <p className="whitespace-pre-line text-forest">{u.message}</p>
                  <p className="text-sm text-stone">{formatDateTime(u.createdAt)}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-stone">Messages from our team will appear here.</p>
          )}
        </Card>
      </div>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="display text-3xl text-forest">Open tenders</h2>
          <Link href="/tenders" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
            All tenders
          </Link>
        </div>
        {!canApply(status) ? (
          <p className="mt-2 text-stone">Submit your registration to apply for these.</p>
        ) : null}
        {tenders.length ? (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {tenders.slice(0, 4).map((t) => (
              <li key={t.id}>
                <Link href={`/tenders/${encodeURIComponent(t.referenceNo)}`} className="lift group block h-full rounded-[1.5rem] border border-line bg-paper-2 p-6">
                  <p className="text-sm text-stone">
                    {t.referenceNo} · {productCategories[t.category]}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-forest group-hover:text-leaf">{t.title}</p>
                  <p className="mt-2 text-sm text-stone">Closes {formatDate(t.closingDate)}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-stone">No tenders are open right now. We&apos;ll list new ones here.</p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="display text-3xl text-forest">My applications</h2>
        {apps.length ? (
          <ul className="mt-4 divide-y divide-line rounded-[1.5rem] border border-line bg-paper-2">
            {apps.slice(0, 5).map((a) => (
              <li key={a.id}>
                <Link href={`/portal/applications/${a.id}`} className="flex flex-wrap items-center gap-3 px-6 py-4 hover:bg-paper">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-forest">{a.tenderTitle}</span>
                    <span className="text-sm text-stone">
                      {a.applicationNo} · applied {formatDate(a.createdAt)}
                    </span>
                  </span>
                  <StatusBadge kind="application" status={a.status} />
                  <ArrowRight className="h-4 w-4 text-stone" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-stone">You haven&apos;t applied for a tender yet.</p>
        )}
      </section>
    </>
  );
}
