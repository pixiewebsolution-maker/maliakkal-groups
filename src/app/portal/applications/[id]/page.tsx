import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { DocumentList } from "@/components/portal/Documents";
import { getMyApplication } from "@/lib/server/data";
import { withdrawApplication } from "@/lib/actions/portal";
import { REPLY_DAYS, formatDate, formatDateTime, formatRupees, productCategories, securityModes } from "@/lib/portal";

export const metadata: Metadata = { title: "Application" };

export default function ApplicationPage({ params, searchParams }: PageProps<"/portal/applications/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Detail({ params, searchParams }: Pick<PageProps<"/portal/applications/[id]">, "params" | "searchParams">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const app = await getMyApplication(id);
  if (!app) notFound();
  const t = app.tender;
  const rows: [string, string][] = [
    ["Product type", productCategories[app.productCategory]],
    ["Product offered", app.productOffered],
    ["Quoted amount", formatRupees(app.quotedAmount) || "Not given"],
    ["Time to finish", `${app.completionDays} days after the purchase order`],
    ["Security", `${securityModes[app.securityMode]}${app.securityAmount ? `, ${formatRupees(app.securityAmount)}` : ""}`],
    ["Reference", [app.securityReference, app.securityBank].filter(Boolean).join(", ") || "Not given"],
    ["Payment terms", "Purchase order with 100% inland LC: accepted"],
    ["Remarks", app.remarks ?? ""],
  ];

  return (
    <>
      <PageTitle title={app.applicationNo} intro={<Link href={`/tenders/${t.referenceNo}`} className="underline decoration-leaf underline-offset-4">{t.referenceNo}: {t.title}</Link>}>
        <StatusBadge kind="application" status={app.status} />
      </PageTitle>

      {sp.new ? (
        <div role="status" className="mb-6 flex gap-3 rounded-[1.5rem] bg-lime/40 p-6 text-forest">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
          <p>
            <span className="block text-lg font-semibold">Application sent.</span>
            We&apos;ll contact you within {REPLY_DAYS} days. We&apos;ve emailed you a copy.
          </p>
        </div>
      ) : null}

      {app.reviewNote ? (
        <Card className="mb-6">
          <h2 className="font-semibold text-forest">Note from our team</h2>
          <p className="mt-1 whitespace-pre-line">{app.reviewNote}</p>
        </Card>
      ) : null}

      <Card>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-stone">{k}</dt>
              <dd className="font-medium whitespace-pre-line text-forest">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-stone">
          Applied {formatDateTime(app.createdAt)}. Tender closes {formatDate(t.closingDate)}.
        </p>
      </Card>

      <Card className="mt-6">
        <h2 className="display text-2xl text-forest">Documents</h2>
        <div className="mt-4">
          <DocumentList
            docs={app.documents.map((d) => ({ ...d, createdAt: d.createdAt.toISOString() }))}
            canDelete={false}
          />
        </div>
      </Card>

      {app.status === "submitted" ? (
        <form action={withdrawApplication} className="mt-6">
          <input type="hidden" name="id" value={app.id} />
          <button type="submit" className="rounded-full border-2 border-red-700 px-5 py-2.5 font-semibold text-red-800 hover:bg-red-700 hover:text-white">
            Withdraw this application
          </button>
        </form>
      ) : null}
    </>
  );
}
