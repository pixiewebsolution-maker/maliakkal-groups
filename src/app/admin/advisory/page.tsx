import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { FilterBar, FilterButtons, FilterSearch, FilterSelect } from "@/components/admin/Filters";
import { listAdvisors, type RequestFilters } from "@/lib/server/admin-data";
import { advisorCategories, advisorDivisions, formatDate, requestStatuses, type AdvisorCategory, type AdvisorDivision } from "@/lib/portal";

export const metadata: Metadata = { title: "Advisory Board" };

export default function AdvisoryAdminPage({ searchParams }: PageProps<"/admin/advisory">) {
  return (
    <>
      <PageTitle title="Advisory Board" intro="Registrations for the Trust Advisory Board. Open one to see the photo, call them and set the status." />
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Results({ searchParams }: { searchParams: PageProps<"/admin/advisory">["searchParams"] }) {
  const sp = await searchParams;
  const f: RequestFilters = { q: one(sp.q), status: one(sp.status), category: one(sp.category) };
  const rows = await listAdvisors(f);
  return (
    <>
      <FilterBar>
        <FilterSearch placeholder="Name, phone, email, qualification or registration number" defaultValue={f.q} />
        <FilterSelect name="status" label="Status" any="Any status" options={Object.entries(requestStatuses).map(([k, v]) => [k, v.label])} defaultValue={f.status} />
        <FilterSelect name="category" label="Category" any="Any category" options={Object.entries(advisorCategories)} defaultValue={f.category} />
        <FilterButtons clearHref="/admin/advisory" className="sm:col-span-2 xl:col-span-2" />
      </FilterBar>
      <p className="mb-4 text-stone">
        {rows.length} registration{rows.length === 1 ? "" : "s"}
      </p>
      {rows.length ? (
        <Table caption="Advisory Board registrations" head={["Name", "Division", "Category", "Qualification", "Registered", "Status"]} minWidth="46rem">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className={td}>
                <Link href={`/admin/advisory/${r.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                  {r.name}
                </Link>
                <span className="block text-sm text-stone">{r.phone}</span>
                <span className="block text-sm text-stone">{r.registrationNo}</span>
              </td>
              <td className={`${td} text-sm`}>{r.division ? advisorDivisions[r.division as AdvisorDivision] : "Not chosen"}</td>
              <td className={`${td} text-sm`}>
                {advisorCategories[r.category as AdvisorCategory]}
                {r.categoryOther ? <span className="block text-stone">{r.categoryOther}</span> : null}
              </td>
              <td className={`${td} text-sm`}>{r.qualification}</td>
              <td className={`${td} text-sm`}>{formatDate(r.createdAt)}</td>
              <td className={td}>
                <StatusBadge kind="request" status={r.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <p className="text-stone">No registrations match.</p>
      )}
    </>
  );
}
