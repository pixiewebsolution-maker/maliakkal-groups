import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { inputClass } from "@/components/forms";
import { listApplications } from "@/lib/server/admin-data";
import { applicationStatuses, formatDate, formatRupees } from "@/lib/portal";

export const metadata: Metadata = { title: "Applications" };

export default function AdminApplicationsPage({ searchParams }: PageProps<"/admin/applications">) {
  return (
    <>
      <PageTitle title="Applications" intro="Bids from registered vendors on your tenders." />
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Results({ searchParams }: { searchParams: PageProps<"/admin/applications">["searchParams"] }) {
  const sp = await searchParams;
  const f = { q: one(sp.q), status: one(sp.status), tenderId: one(sp.tender) };
  const rows = await listApplications(f);
  return (
    <>
      <form method="get" className="mb-6 grid gap-3 rounded-[1.5rem] border border-line bg-paper-2 p-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] [&>*]:min-w-0">
        {f.tenderId ? <input type="hidden" name="tender" value={f.tenderId} /> : null}
        <label>
          <span className="sr-only">Search</span>
          <input name="q" defaultValue={f.q} placeholder="Application number, applicant or tender reference" className={`${inputClass} mt-0`} />
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select name="status" defaultValue={f.status ?? ""} className={`${inputClass} mt-0`}>
            <option value="">Any status</option>
            {Object.entries(applicationStatuses).map(([k, s]) => (
              <option key={k} value={k}>{s.label}</option>
            ))}
          </select>
        </label>
        <div className="flex gap-2">
          <button type="submit" className="rounded-full bg-forest px-5 py-3 font-semibold text-paper hover:bg-leaf">Filter</button>
          <Link href="/admin/applications" className="rounded-full px-4 py-3 font-semibold text-forest hover:bg-forest/8">Clear</Link>
        </div>
      </form>
      {rows.length ? (
        <Table caption="Applications" head={["Applicant", "Tender", "Quote", "Time to finish", "Applied", "Status"]} minWidth="56rem">
          {rows.map((a) => (
            <tr key={a.id}>
              <td className={td}>
                <Link href={`/admin/applications/${a.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                  {a.organisationName || a.name}
                </Link>
                <span className="block text-sm text-stone">{a.applicationNo}</span>
              </td>
              <td className={`${td} text-sm`}>
                {a.tenderRef}
                <span className="block text-stone">{a.tenderTitle}</span>
              </td>
              <td className={td}>{formatRupees(a.quotedAmount) || "—"}</td>
              <td className={td}>{a.completionDays} days</td>
              <td className={`${td} text-sm`}>{formatDate(a.createdAt)}</td>
              <td className={td}>
                <StatusBadge kind="application" status={a.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <p className="text-stone">No applications match.</p>
      )}
    </>
  );
}
