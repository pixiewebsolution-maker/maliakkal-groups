import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AlertTriangle } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getOverview } from "@/lib/server/admin-data";
import { REPLY_DAYS, formatDate, registrationStatuses } from "@/lib/portal";

export const metadata: Metadata = { title: "Overview" };

export default function AdminHome() {
  return (
    <>
      <PageTitle title="Overview" intro={`Registrations and applications waiting for you. We promise every applicant a reply within ${REPLY_DAYS} days.`}>
        <ButtonLink href="/admin/tenders/new">New tender</ButtonLink>
      </PageTitle>
      <Suspense fallback={<Loading />}>
        <Overview />
      </Suspense>
    </>
  );
}

async function Overview() {
  const o = await getOverview();
  const tiles: [string, number, string][] = [
    ["New tender registrations", o.counts.submitted ?? 0, "/admin/registrations?status=submitted"],
    ["Under review", o.counts.under_review ?? 0, "/admin/registrations?status=under_review"],
    ["Approved vendors", o.counts.approved ?? 0, "/admin/registrations?status=approved"],
    ["Not yet submitted", o.counts.draft ?? 0, "/admin/registrations?status=draft"],
    ["Open tenders", o.openTenders, "/admin/tenders"],
    ["New applications", o.newApps, "/admin/applications?status=submitted"],
    ["New Advisory Board registrations", o.newAdvisors, "/admin/advisory?status=submitted"],
    ["New BPL families", o.newBpl, "/admin/bpl?status=submitted"],
    ["New complaints", o.newComplaints, "/admin/complaints?status=received"],
  ];
  return (
    <>
      {o.overdue > 0 ? (
        <Link href="/admin/registrations?overdue=1" className="mb-6 flex items-center gap-3 rounded-[1.5rem] border border-saffron/40 bg-saffron/10 p-5 text-forest hover:bg-saffron/15">
          <AlertTriangle className="h-6 w-6 shrink-0 text-saffron-2" aria-hidden />
          <span>
            <span className="font-semibold">
              {o.overdue} registration{o.overdue === 1 ? "" : "s"} waiting more than {REPLY_DAYS} days
            </span>{" "}
            without a recorded call, WhatsApp, email or letter. Contact them today.
          </span>
        </Link>
      ) : null}
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map(([label, n, href]) => (
          <li key={label}>
            <Link href={href} className="lift block rounded-[1.5rem] border border-line bg-paper-2 p-6">
              <span className="display block text-5xl text-leaf">{n}</span>
              <span className="mt-1 block font-semibold text-forest">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Card className="mt-8">
        <h2 className="display text-3xl text-forest">Waiting longest</h2>
        {o.recent.length ? (
          <ul className="mt-4 divide-y divide-line">
            {o.recent.map((r) => (
              <li key={r.userId}>
                <Link href={`/admin/registrations/${r.userId}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-leaf">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-forest">{r.org || r.name}</span>
                    <span className="text-sm text-stone">
                      {r.registrationNo} · submitted {formatDate(r.submittedAt)}
                    </span>
                  </span>
                  <StatusBadge kind="registration" status={r.status} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-stone">Nothing is waiting. {registrationStatuses.submitted.label} registrations appear here.</p>
        )}
      </Card>
    </>
  );
}
