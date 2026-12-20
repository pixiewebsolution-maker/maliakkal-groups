import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { ComplaintStatusForm } from "@/components/admin/AdminForms";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getComplaint } from "@/lib/server/admin-data";
import { complaintTopics, formatDateTime } from "@/lib/portal";

export const metadata: Metadata = { title: "Complaint" };

export default function ComplaintAdminPage({ params }: PageProps<"/admin/complaints/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}

const btn = "inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 font-semibold text-paper hover:bg-leaf";

async function Detail({ params }: { params: PageProps<"/admin/complaints/[id]">["params"] }) {
  const { id } = await params;
  const c = await getComplaint(id);
  if (!c) notFound();
  const waText = encodeURIComponent(`Hello ${c.name}, this is Maliakkal Groups about your complaint ${c.complaintNo}.`);
  const facts: [string, string][] = [
    ["About", complaintTopics[c.topic]],
    ["Order, registration or payment number", c.referenceNo ?? "Not given"],
    ["Mobile", c.phone],
    ["Email", c.email ?? "Not given"],
  ];
  return (
    <>
      <Link href="/admin/complaints" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All complaints
      </Link>
      <div className="mt-4">
        <PageTitle title={c.name} intro={`${c.complaintNo}, sent ${formatDateTime(c.createdAt)}`}>
          <StatusBadge kind="complaint" status={c.status} />
        </PageTitle>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
        <Card className="self-start">
          <h2 className="display text-2xl text-forest">Complaint</h2>
          <p className="mt-3 break-words whitespace-pre-line text-forest">{c.message}</p>
          <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="text-sm text-stone">{k}</dt>
                <dd className="font-medium break-words text-forest">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <div className="space-y-6">
          <Card>
            <h2 className="display text-2xl text-forest">Contact</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${c.phone}`} className={btn}>
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a href={`https://wa.me/${c.phone.replace(/\D/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className={btn}>
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
              {c.email ? (
                <a href={`mailto:${c.email}?subject=${encodeURIComponent(`Your complaint ${c.complaintNo}`)}`} className={btn}>
                  <Mail className="h-4 w-4" aria-hidden /> Email
                </a>
              ) : null}
            </div>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">Stage and reply</h2>
            {c.reviewedAt ? (
              <p className="mt-1 text-sm text-stone">
                Last updated {formatDateTime(c.reviewedAt)}
                {c.reviewerName ? ` by ${c.reviewerName}` : ""}.
              </p>
            ) : null}
            <div className="mt-4">
              <ComplaintStatusForm id={c.id} status={c.status} reply={c.reply} note={c.adminNote} hasEmail={!!c.email} />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
