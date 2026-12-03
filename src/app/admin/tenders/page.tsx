import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ButtonLink } from "@/components/Button";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Table, td } from "@/components/admin/Table";
import { listTenders } from "@/lib/server/admin-data";
import { formatDateTime, formatRupees, productCategories } from "@/lib/portal";
import { setTenderStatus } from "@/lib/actions/admin";

export const metadata: Metadata = { title: "Tenders" };

export default function AdminTendersPage() {
  return (
    <>
      <PageTitle title="Tenders" intro="Create a tender and publish it: it appears at /tenders and registered vendors can apply. Close it when the deadline passes.">
        <ButtonLink href="/admin/tenders/new">New tender</ButtonLink>
      </PageTitle>
      <Suspense fallback={<Loading />}>
        <List />
      </Suspense>
    </>
  );
}

async function List() {
  const rows = await listTenders();
  if (!rows.length) return <p className="text-stone">No tenders yet. Create the first one.</p>;
  return (
    <Table caption="Tenders" head={["Tender", "Category", "EMD", "Closes", "Applications", "Status"]}>
      {rows.map(({ t, applications }) => (
        <tr key={t.id}>
          <td className={td}>
            <Link href={`/admin/tenders/${t.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
              {t.title}
            </Link>
            <span className="block text-sm text-stone">{t.referenceNo}</span>
          </td>
          <td className={`${td} text-sm`}>{productCategories[t.category]}</td>
          <td className={`${td} text-sm`}>{formatRupees(t.emdAmount) || "—"}</td>
          <td className={`${td} text-sm`}>{formatDateTime(t.closingDate)}</td>
          <td className={td}>
            <Link href={`/admin/applications?tender=${t.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
              {applications}
            </Link>
          </td>
          <td className={td}>
            <StatusBadge kind="tender" status={t.status} />
            {t.status === "draft" ? (
              <form action={setTenderStatus} className="mt-2">
                <input type="hidden" name="id" value={t.id} />
                <input type="hidden" name="to" value="open" />
                <button type="submit" className="text-sm font-semibold text-forest underline decoration-leaf underline-offset-4">
                  Publish now
                </button>
              </form>
            ) : null}
          </td>
        </tr>
      ))}
    </Table>
  );
}
