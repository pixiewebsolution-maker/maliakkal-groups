import type { ReactNode } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Card } from "@/components/portal/Shell";
import { DocumentList } from "@/components/portal/Documents";
import { RequestStatusForm } from "@/components/admin/AdminForms";
import { formatDateTime } from "@/lib/portal";

type Doc = { id: string; kind: string; label: string | null; originalName: string; mimeType: string; size: number; createdAt: Date };

/** The detail page body shared by Advisory Board and BPL family registrations. */
export function RequestDetail({
  kind,
  id,
  status,
  adminNote,
  reviewedAt,
  reviewerName,
  name,
  phone,
  email,
  registrationNo,
  rows,
  docs,
  aside,
}: {
  kind: "advisor" | "bpl";
  id: string;
  status: string;
  adminNote: string | null;
  reviewedAt: Date | null;
  reviewerName: string | null;
  name: string;
  phone: string;
  email: string | null;
  registrationNo: string;
  rows: [string, ReactNode][];
  docs: Doc[];
  aside?: ReactNode;
}) {
  const what = kind === "advisor" ? "Advisory Board registration" : "BPL family registration";
  const waText = encodeURIComponent(`Hello ${name}, this is Maliakkal Groups about your ${what} ${registrationNo}.`);
  const btn = "inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 font-semibold text-paper hover:bg-leaf";
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
      <div className="space-y-6">
        <Card>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {rows
              .filter(([, v]) => v !== null && v !== undefined && v !== "")
              .map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-sm text-stone">{k}</dt>
                  <dd className="font-medium break-words whitespace-pre-line text-forest">{v}</dd>
                </div>
              ))}
          </dl>
        </Card>
        <Card>
          <h2 className="display text-2xl text-forest">Documents</h2>
          <div className="mt-4">
            <DocumentList docs={docs.map((d) => ({ ...d, createdAt: d.createdAt.toISOString() }))} canDelete={false} />
          </div>
        </Card>
      </div>
      <div className="space-y-6">
        {aside}
        <Card>
          <h2 className="display text-2xl text-forest">Contact</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={`tel:${phone}`} className={btn}>
              <Phone className="h-4 w-4" aria-hidden /> Call
            </a>
            <a href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className={btn}>
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            {email ? (
              <a href={`mailto:${email}?subject=${encodeURIComponent(`Your ${what} ${registrationNo}`)}`} className={btn}>
                <Mail className="h-4 w-4" aria-hidden /> Email
              </a>
            ) : null}
          </div>
        </Card>
        <Card>
          <h2 className="display text-2xl text-forest">Review</h2>
          {reviewedAt ? (
            <p className="mt-1 text-sm text-stone">
              Last updated {formatDateTime(reviewedAt)}
              {reviewerName ? ` by ${reviewerName}` : ""}.
            </p>
          ) : null}
          <div className="mt-4">
            <RequestStatusForm kind={kind} id={id} status={status} note={adminNote} hasEmail={!!email} />
          </div>
        </Card>
      </div>
    </div>
  );
}
