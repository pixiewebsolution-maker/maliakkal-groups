import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { FilterBar, FilterButtons, FilterSearch, FilterSelect } from "@/components/admin/Filters";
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
      <FilterBar>
        {f.tenderId ? <input type="hidden" name="tender" value={f.tenderId} /> : null}
        <FilterSearch placeholder="Application number, applicant or tender reference" defaultValue={f.q} />
        <FilterSelect name="status" label="Status" any="Any status" options={Object.entries(applicationStatuses).map(([k, v]) => [k, v.label])} defaultValue={f.status} />
        <FilterButtons clearHref="/admin/applications" className="xl:col-span-3" />
      </FilterBar>
      {rows.length ? (
        <Table caption="Applications" head={["Applicant", "Tender", "Quote", "Time to finish", "Applied", "Status"]} minWidth="46rem">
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
