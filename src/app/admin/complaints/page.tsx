import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { FilterBar, FilterButtons, FilterSearch, FilterSelect } from "@/components/admin/Filters";
import { listComplaints, type RequestFilters } from "@/lib/server/admin-data";
import { complaintStatuses, complaintTopics, formatDate } from "@/lib/portal";

export const metadata: Metadata = { title: "Complaint Cell" };

export default function ComplaintsAdminPage({ searchParams }: PageProps<"/admin/complaints">) {
  return (
    <>
      <PageTitle title="Complaint Cell" intro="Complaints sent on the website. Open one to call the person, reply and set its stage." />
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Results({ searchParams }: { searchParams: PageProps<"/admin/complaints">["searchParams"] }) {
  const sp = await searchParams;
  const f: RequestFilters = { q: one(sp.q), status: one(sp.status), category: one(sp.category) };
  const rows = await listComplaints(f);
  return (
    <>
      <FilterBar>
        <FilterSearch placeholder="Name, phone, email, number or words in the complaint" defaultValue={f.q} />
        <FilterSelect name="status" label="Stage" any="Any stage" options={Object.entries(complaintStatuses).map(([k, v]) => [k, v.label])} defaultValue={f.status} />
        <FilterSelect name="category" label="About" any="Anything" options={Object.entries(complaintTopics)} defaultValue={f.category} />
        <FilterButtons clearHref="/admin/complaints" className="sm:col-span-2 xl:col-span-2" />
      </FilterBar>
      <p className="mb-4 text-stone">
        {rows.length} complaint{rows.length === 1 ? "" : "s"}
      </p>
      {rows.length ? (
        <Table caption="Complaints" head={["Name", "About", "Complaint", "Sent", "Stage"]} minWidth="46rem">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className={td}>
                <Link href={`/admin/complaints/${r.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                  {r.name}
                </Link>
                <span className="block text-sm text-stone">{r.phone}</span>
                <span className="block text-sm text-stone">{r.complaintNo}</span>
              </td>
              <td className={`${td} text-sm`}>
                {complaintTopics[r.topic]}
                {r.referenceNo ? <span className="block text-stone">{r.referenceNo}</span> : null}
              </td>
              <td className={`${td} max-w-[22rem] text-sm`}>
                <span className="line-clamp-3">{r.message}</span>
              </td>
              <td className={`${td} text-sm`}>{formatDate(r.createdAt)}</td>
              <td className={td}>
                <StatusBadge kind="complaint" status={r.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <p className="text-stone">No complaints match.</p>
      )}
    </>
  );
}
