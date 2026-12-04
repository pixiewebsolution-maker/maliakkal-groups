import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Download } from "lucide-react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { listRegistrations, type RegistrationFilters } from "@/lib/server/admin-data";
import { REPLY_DAYS, applicantTypes, formatDate, productCategories, registrationStatuses, type ApplicantType } from "@/lib/portal";
import { FilterBar, FilterButtons, FilterSearch, FilterSelect } from "@/components/admin/Filters";

export const metadata: Metadata = { title: "Tender registrations" };

export default function RegistrationsPage({ searchParams }: PageProps<"/admin/registrations">) {
  return (
    <>
      <PageTitle title="Tender registrations" intro="Every vendor who has signed up for tenders. Open one to review it, change its status or record a contact." />
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Results({ searchParams }: { searchParams: PageProps<"/admin/registrations">["searchParams"] }) {
  const sp = await searchParams;
  const f: RegistrationFilters = { q: one(sp.q), status: one(sp.status), type: one(sp.type), category: one(sp.category), overdue: one(sp.overdue) };
  const rows = await listRegistrations(f);
  const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString();

  return (
    <>
      <FilterBar>
        <FilterSearch placeholder="Name, organisation, phone, GSTIN, registration number or district" defaultValue={f.q} />
        <FilterSelect name="status" label="Status" any="Any status" options={Object.entries(registrationStatuses).map(([k, v]) => [k, v.label])} defaultValue={f.status} />
        <FilterSelect name="type" label="Type of applicant" any="Any type" options={Object.entries(applicantTypes)} defaultValue={f.type} />
        <FilterSelect name="category" label="Products" any="Any products" options={Object.entries(productCategories)} defaultValue={f.category} />
        <FilterButtons clearHref="/admin/registrations" />
      </FilterBar>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-stone">
          {rows.length} registration{rows.length === 1 ? "" : "s"}
          {f.overdue ? `, waiting over ${REPLY_DAYS} days without contact` : ""}
        </p>
        <a href={`/admin/registrations/export${qs ? `?${qs}` : ""}`} className="inline-flex items-center gap-2 font-semibold text-forest underline decoration-leaf underline-offset-4">
          <Download className="h-4 w-4" aria-hidden /> Download as CSV
        </a>
      </div>

      {rows.length ? (
        <Table caption="Registrations" head={["Applicant", "Type", "Products", "Location", "Submitted", "Status"]} minWidth="46rem">
          {rows.map((r) => {
            const late = r.replyOverdue;
            return (
              <tr key={r.userId}>
                <td className={td}>
                  <Link href={`/admin/registrations/${r.userId}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                    {r.organisationName || r.name}
                  </Link>
                  <span className="block text-sm text-stone">
                    {r.name} · {r.phone}
                  </span>
                  {r.registrationNo ? <span className="block text-sm text-stone">{r.registrationNo}</span> : null}
                </td>
                <td className={`${td} text-sm`}>
                  {r.applicantType ? applicantTypes[r.applicantType as ApplicantType] : "—"}
                  {r.experience ? <span className="block text-stone">{r.experience === "fresher" ? "Fresher" : "Experienced"}</span> : null}
                </td>
                <td className={`${td} text-sm`}>{r.productCategories.map((c) => (c === "edible" ? "Edible" : "Fuel and energy")).join(", ") || "—"}</td>
                <td className={`${td} text-sm`}>{[r.district, r.state].filter(Boolean).join(", ") || "—"}</td>
                <td className={`${td} text-sm`}>
                  {r.submittedAt ? formatDate(r.submittedAt) : "—"}
                  {late ? <span className="block font-semibold text-saffron-2">Reply overdue</span> : null}
                </td>
                <td className={td}>
                  <StatusBadge kind="registration" status={r.status} />
                </td>
              </tr>
            );
          })}
        </Table>
      ) : (
        <p className="text-stone">No registrations match.</p>
      )}
    </>
  );
}
