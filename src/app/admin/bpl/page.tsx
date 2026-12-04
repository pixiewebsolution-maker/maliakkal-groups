import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { FilterBar, FilterButtons, FilterSearch, FilterSelect } from "@/components/admin/Filters";
import { listBpl, type RequestFilters } from "@/lib/server/admin-data";
import { formatDate, requestStatuses, type BplProof } from "@/lib/portal";

export const metadata: Metadata = { title: "BPL families" };

export default function BplAdminPage({ searchParams }: PageProps<"/admin/bpl">) {
  return (
    <>
      <PageTitle title="BPL families" intro="Families below the poverty line who registered for ₹24 meals and food. Check their proof, call them, then approve." />
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
const shortProof: Record<BplProof, string> = {
  ration_card_aay: "Yellow ration card (AAY)",
  ration_card_phh: "Pink ration card (BPL)",
  bpl_certificate: "BPL certificate",
  income_certificate: "Income certificate",
  other: "Other proof",
};

async function Results({ searchParams }: { searchParams: PageProps<"/admin/bpl">["searchParams"] }) {
  const sp = await searchParams;
  const f: RequestFilters = { q: one(sp.q), status: one(sp.status), category: one(sp.category) };
  const rows = await listBpl(f);
  return (
    <>
      <FilterBar>
        <FilterSearch placeholder="Name, phone, ration card number, district, PIN code, church or registration number" defaultValue={f.q} />
        <FilterSelect name="status" label="Status" any="Any status" options={Object.entries(requestStatuses).map(([k, v]) => [k, v.label])} defaultValue={f.status} />
        <FilterSelect name="category" label="Proof" any="Any proof" options={Object.entries(shortProof)} defaultValue={f.category} />
        <FilterButtons clearHref="/admin/bpl" className="sm:col-span-2 xl:col-span-2" />
      </FilterBar>
      <p className="mb-4 text-stone">
        {rows.length} famil{rows.length === 1 ? "y" : "ies"}
      </p>
      {rows.length ? (
        <Table caption="BPL family registrations" head={["Head of family", "Members", "Proof", "Place", "Registered", "Status"]} minWidth="46rem">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className={td}>
                <Link href={`/admin/bpl/${r.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                  {r.headName}
                </Link>
                <span className="block text-sm text-stone">{r.phone}</span>
                <span className="block text-sm text-stone">{r.registrationNo}</span>
              </td>
              <td className={`${td} text-sm`}>{r.familyMembers}</td>
              <td className={`${td} text-sm`}>
                {shortProof[r.proofType as BplProof]}
                {r.proofNumber ? <span className="block text-stone">{r.proofNumber}</span> : null}
              </td>
              <td className={`${td} text-sm`}>
                {r.district}, {r.state}
                <span className="block text-stone">{r.pincode}</span>
              </td>
              <td className={`${td} text-sm`}>{formatDate(r.createdAt)}</td>
              <td className={td}>
                <StatusBadge kind="request" status={r.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <p className="text-stone">No families match.</p>
      )}
    </>
  );
}
