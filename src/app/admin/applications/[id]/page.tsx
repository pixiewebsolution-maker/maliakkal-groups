import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { DocumentList } from "@/components/portal/Documents";
import { ActivityLog } from "@/components/admin/ActivityLog";
import { ApplicationStatusForm, ContactForm } from "@/components/admin/AdminForms";
import { getApplicationForAdmin } from "@/lib/server/admin-data";
import { formatDateTime, formatPaise, formatRupees, productCategories, securityModes } from "@/lib/portal";

export const metadata: Metadata = { title: "Application" };

export default function AdminApplicationPage({ params }: PageProps<"/admin/applications/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: PageProps<"/admin/applications/[id]">["params"] }) {
  const { id } = await params;
  const d = await getApplicationForAdmin(id);
  if (!d) notFound();
  const { app, profile, log } = d;
  const t = app.tender;
  const late = t.completionDays && app.completionDays > t.completionDays;
  const rows: [string, string][] = [
    ["Tender", `${t.referenceNo}: ${t.title}`],
    ["Product type", productCategories[app.productCategory]],
    ["Product offered", app.productOffered],
    ["Quoted amount", formatRupees(app.quotedAmount) || "Not given"],
    ["Time to finish", `${app.completionDays} days${t.completionDays ? ` (tender asks for ${t.completionDays})` : ""}`],
    ["Security", `${securityModes[app.securityMode]}${app.securityAmount ? `, ${formatRupees(app.securityAmount)}` : ""}${t.emdAmount ? ` (tender EMD ${formatRupees(t.emdAmount)})` : ""}`],
    ["Security reference", [app.securityReference, app.securityBank].filter(Boolean).join(", ") || "Not given"],
    ["100% inland LC", app.acceptsInlandLc ? "Accepted" : "Not accepted"],
    ["Remarks", app.remarks ?? ""],
    ["Applied", formatDateTime(app.createdAt)],
    [
      "Application fee",
      app.payments[0]
        ? `${formatPaise(app.payments[0].amount)} paid ${app.payments[0].paidAt ? formatDateTime(app.payments[0].paidAt) : ""} · Razorpay ${app.payments[0].razorpayPaymentId}`
        : app.status === "payment_pending"
          ? "Not paid yet. The vendor hasn't finished applying."
          : "Not paid (sent before online payment was switched on)",
    ],
  ];

  return (
    <>
      <Link href={`/admin/tenders/${t.id}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        Back to {t.referenceNo}
      </Link>
      <div className="mt-4">
        <PageTitle
          title={app.applicationNo}
          intro={
            <>
              <Link href={`/admin/registrations/${app.user.id}`} className="underline decoration-leaf underline-offset-4">
                {profile?.organisationName || app.user.name}
              </Link>{" "}
              · {app.user.phone} · {app.user.email}
              {profile ? <> · registration <StatusBadge kind="registration" status={profile.status} className="ml-1 align-middle" /></> : null}
            </>
          }
        >
          <StatusBadge kind="application" status={app.status} />
        </PageTitle>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
        <div className="space-y-6">
          <Card>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {rows.filter(([, v]) => v).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-stone">{k}</dt>
                  <dd className={`font-medium whitespace-pre-line text-forest ${k === "Time to finish" && late ? "text-saffron-2" : ""}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">Documents</h2>
            <div className="mt-4">
              <DocumentList docs={app.documents.map((x) => ({ ...x, createdAt: x.createdAt.toISOString() }))} canDelete={false} />
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <h2 className="display text-2xl text-forest">Decision</h2>
            <div className="mt-4">
              <ApplicationStatusForm id={app.id} status={app.status} />
            </div>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">Record a contact</h2>
            <div className="mt-4">
              <ContactForm userId={app.user.id} applicationId={app.id} />
            </div>
            <div className="mt-6">
              <ActivityLog items={log} />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
