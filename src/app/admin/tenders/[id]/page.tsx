import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FileText, Trash2 } from "lucide-react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { TenderForm } from "@/components/admin/TenderForm";
import { Table, td } from "@/components/admin/Table";
import { getTenderForAdmin } from "@/lib/server/admin-data";
import { deleteTenderDocument, setTenderStatus } from "@/lib/actions/admin";
import { formatBytes, formatDate, formatRupees } from "@/lib/portal";

export const metadata: Metadata = { title: "Tender" };

/** Formats a date for a datetime-local input, in India time. */
const local = (d: Date | null) =>
  d ? new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 16) : undefined;
const num = (v: string | number | null) => (v === null ? undefined : String(Number(v)));

export default function AdminTenderPage({ params, searchParams }: PageProps<"/admin/tenders/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Detail({ params, searchParams }: Pick<PageProps<"/admin/tenders/[id]">, "params" | "searchParams">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const d = await getTenderForAdmin(id);
  if (!d) notFound();
  const { tender: t, docs, apps } = d;

  return (
    <>
      <Link href="/admin/tenders" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All tenders
      </Link>
      <div className="mt-4">
        <PageTitle title={t.title} intro={<>{t.referenceNo} · {t.status === "draft" ? "not published yet" : <Link href={`/tenders/${t.referenceNo}`} className="underline decoration-leaf underline-offset-4">public page</Link>}</>}>
          <StatusBadge kind="tender" status={t.status} />
        </PageTitle>
      </div>

      <Notice sp={sp} />

      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-line bg-paper-2 p-5">
        <p className="mr-auto text-forest">
          {t.status === "open"
            ? "Published: vendors can see this tender and apply."
            : t.status === "draft"
              ? "Draft: only admins can see this tender."
              : "Applications are closed."}
        </p>
        {t.status !== "open" ? (
          <form action={setTenderStatus}>
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="to" value="open" />
            <button type="submit" className="rounded-full bg-forest px-6 py-3 font-semibold text-paper hover:bg-leaf">
              {t.status === "draft" ? "Publish now" : "Reopen for applications"}
            </button>
          </form>
        ) : (
          <form action={setTenderStatus}>
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="to" value="closed" />
            <button type="submit" className="rounded-full border-2 border-forest px-6 py-2.5 font-semibold text-forest hover:bg-forest hover:text-paper">
              Close applications
            </button>
          </form>
        )}
        {t.status === "open" ? (
          <form action={setTenderStatus}>
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="to" value="draft" />
            <button type="submit" className="rounded-full px-4 py-2.5 font-semibold text-stone hover:bg-forest/8 hover:text-forest">
              Unpublish
            </button>
          </form>
        ) : null}
      </div>

      <Card className="mb-6">
        <h2 className="display text-2xl text-forest">Applications ({apps.length})</h2>
        {apps.length ? (
          <div className="mt-4">
            <Table caption="Applications for this tender" head={["Applicant", "Quote", "Time to finish", "Security", "Applied", "Status"]}>
              {apps.map((a) => (
                <tr key={a.id}>
                  <td className={td}>
                    <Link href={`/admin/applications/${a.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                      {a.organisationName || a.name}
                    </Link>
                    <span className="block text-sm text-stone">{a.applicationNo}</span>
                  </td>
                  <td className={td}>{formatRupees(a.quotedAmount) || "—"}</td>
                  <td className={td}>{a.completionDays} days</td>
                  <td className={`${td} text-sm`}>
                    {a.securityMode.toUpperCase()} {formatRupees(a.securityAmount)}
                  </td>
                  <td className={`${td} text-sm`}>{formatDate(a.createdAt)}</td>
                  <td className={td}>
                    <StatusBadge kind="application" status={a.status} />
                  </td>
                </tr>
              ))}
            </Table>
          </div>
        ) : (
          <p className="mt-3 text-stone">No applications yet.</p>
        )}
      </Card>

      {docs.length ? (
        <Card className="mb-6">
          <h2 className="display text-2xl text-forest">Tender documents</h2>
          <ul className="mt-4 divide-y divide-line">
            {docs.map((doc) => (
              <li key={doc.id} className="flex flex-wrap items-center gap-3 py-3">
                <FileText className="h-5 w-5 text-leaf" aria-hidden />
                <a href={`/api/files/${doc.id}`} target="_blank" rel="noopener" className="min-w-0 flex-1 font-semibold break-all text-forest underline decoration-leaf underline-offset-4">
                  {doc.label || doc.originalName}
                </a>
                <span className="text-sm text-stone">{formatBytes(doc.size)}</span>
                <form action={deleteTenderDocument}>
                  <input type="hidden" name="id" value={doc.id} />
                  <button type="submit" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-stone hover:bg-red-50 hover:text-red-800">
                    <Trash2 className="h-4 w-4" aria-hidden /> Remove
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <h2 className="display mb-4 text-3xl text-forest">Edit tender</h2>
      <TenderForm
        id={t.id}
        initial={{
          title: t.title,
          referenceNo: t.referenceNo,
          category: t.category,
          status: t.status,
          summary: t.summary,
          description: t.description,
          eligibility: t.eligibility ?? undefined,
          quantity: t.quantity ?? undefined,
          location: t.location ?? undefined,
          estimatedValue: num(t.estimatedValue),
          emdAmount: num(t.emdAmount),
          bgPercent: num(t.bgPercent),
          completionDays: num(t.completionDays),
          paymentTerms: t.paymentTerms,
          openingDate: local(t.openingDate),
          closingDate: local(t.closingDate),
        }}
      />
    </>
  );
}

function Notice({ sp }: { sp: Record<string, string | string[] | undefined> }) {
  const box = "mb-6 rounded-2xl px-5 py-4";
  if (sp.error === "closing")
    return (
      <p role="alert" className={`${box} border border-saffron/40 bg-saffron/10 text-forest`}>
        The closing date has passed. Change it to a future date below, then publish.
      </p>
    );
  if (sp.published !== undefined) {
    const n = Number(sp.published);
    return (
      <p role="status" className={`${box} bg-lime/35 text-forest`}>
        Tender published. Vendors can see it at /tenders and apply.
        {n === 0 ? " No registered vendors supply this category yet, so no one was emailed." : Number.isFinite(n) ? ` ${n === 1 ? "1 registered vendor who supplies" : `${n} registered vendors who supply`} this category ${n === 1 ? "is" : "are"} being told by email and on their dashboard.` : ""}
      </p>
    );
  }
  if (sp.closed) return <p role="status" className={`${box} bg-water text-forest`}>Applications are closed. The tender stays visible in the closed list.</p>;
  if (sp.drafted) return <p role="status" className={`${box} bg-water text-forest`}>Tender unpublished. Only admins can see it now.</p>;
  if (sp.created) return <p role="status" className={`${box} bg-lime/35 text-forest`}>Draft saved. Publish it when it&apos;s ready.</p>;
  return null;
}
