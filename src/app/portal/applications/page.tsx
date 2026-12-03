import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ButtonLink } from "@/components/Button";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getMyApplications } from "@/lib/server/data";
import { formatDate, formatRupees } from "@/lib/portal";

export const metadata: Metadata = { title: "My applications" };

export default function ApplicationsPage() {
  return (
    <>
      <PageTitle title="My applications" intro="Every tender you have applied for, and where it stands.">
        <ButtonLink href="/tenders" variant="outline">See open tenders</ButtonLink>
      </PageTitle>
      <Suspense fallback={<Loading />}>
        <List />
      </Suspense>
    </>
  );
}

async function List() {
  const apps = await getMyApplications();
  if (!apps.length) return <p className="text-stone">You haven&apos;t applied for a tender yet.</p>;
  return (
    <div className="overflow-x-auto rounded-[1.5rem] border border-line bg-paper-2">
      <table className="w-full min-w-[40rem] text-left">
        <thead className="border-b border-line text-sm text-stone">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Tender</th>
            <th scope="col" className="px-5 py-3 font-medium">Application</th>
            <th scope="col" className="px-5 py-3 font-medium">Time to finish</th>
            <th scope="col" className="px-5 py-3 font-medium">Quote</th>
            <th scope="col" className="px-5 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {apps.map((a) => (
            <tr key={a.id}>
              <td className="px-5 py-4">
                <Link href={`/portal/applications/${a.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                  {a.tenderTitle}
                </Link>
                <span className="block text-sm text-stone">{a.tenderRef}</span>
              </td>
              <td className="px-5 py-4 text-sm">
                {a.applicationNo}
                <span className="block text-stone">{formatDate(a.createdAt)}</span>
              </td>
              <td className="px-5 py-4">{a.completionDays} days</td>
              <td className="px-5 py-4">{formatRupees(a.quotedAmount) || "—"}</td>
              <td className="px-5 py-4">
                <StatusBadge kind="application" status={a.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
