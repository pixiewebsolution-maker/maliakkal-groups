import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { RegistrationSummary } from "@/components/portal/RegistrationSummary";
import { DocumentList } from "@/components/portal/Documents";
import { ActivityLog } from "@/components/admin/ActivityLog";
import { ContactForm, NoteForm, RegistrationStatusForm } from "@/components/admin/AdminForms";
import { getRegistrationDetail } from "@/lib/server/admin-data";
import { setAccountAccess } from "@/lib/actions/admin";
import { REPLY_DAYS, formatDate, formatDateTime, requiredDocuments } from "@/lib/portal";
import { getCurrentUser } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Registration" };

export default function RegistrationAdminPage({ params }: PageProps<"/admin/registrations/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}

const digits = (p: string) => p.replace(/\D/g, "");

async function Detail({ params }: { params: PageProps<"/admin/registrations/[id]">["params"] }) {
  const { id } = await params;
  const [d, me] = await Promise.all([getRegistrationDetail(id), getCurrentUser()]);
  if (!d) notFound();
  const { user, profile, referees, documents, applications, log } = d;
  const status = profile?.status ?? "draft";
  const phone = profile?.phone ?? user.phone;
  const wa = profile?.whatsapp ?? phone;
  const have = new Set(documents.map((x) => x.kind));
  const missing = requiredDocuments(profile ?? {}).filter((k) => !have.has(k));
  const dueBy = profile?.submittedAt ? new Date(profile.submittedAt.getTime() + REPLY_DAYS * 86400000) : null;
  const waText = encodeURIComponent(
    `Hello ${user.name}, this is Maliakkal Groups about your tender registration ${profile?.registrationNo ?? ""}.`,
  );

  return (
    <>
      <Link href="/admin/registrations" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All registrations
      </Link>
      <div className="mt-4">
        <PageTitle
          title={profile?.organisationName || user.name}
          intro={
            <>
              {user.name} · {user.email} · joined {formatDate(user.createdAt)}
              {profile?.registrationNo ? ` · ${profile.registrationNo}` : ""}
              {user.disabled ? <strong className="ml-2 text-red-800">Account disabled</strong> : null}
            </>
          }
        >
          <StatusBadge kind="registration" status={status} />
        </PageTitle>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
        <div className="space-y-6">
          {profile && status !== "draft" ? (
            <RegistrationSummary profile={profile} referees={referees} />
          ) : (
            <Card>
              <p className="text-forest">This applicant hasn&apos;t submitted their registration yet.</p>
              {profile ? <div className="mt-5"><RegistrationSummary profile={profile} referees={referees} /></div> : null}
            </Card>
          )}
          <Card>
            <h2 className="display text-2xl text-forest">Documents</h2>
            {missing.length ? <p className="mt-2 text-saffron-2">Missing: {missing.join(", ").replaceAll("_", " ")}</p> : null}
            <div className="mt-4">
              <DocumentList docs={documents.map((x) => ({ ...x, createdAt: x.createdAt.toISOString() }))} canDelete={false} />
            </div>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">Applications</h2>
            {applications.length ? (
              <ul className="mt-4 divide-y divide-line">
                {applications.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
                    <Link href={`/admin/applications/${a.id}`} className="min-w-0 flex-1 font-semibold text-forest underline decoration-leaf underline-offset-4">
                      {a.tenderRef}: {a.tenderTitle}
                    </Link>
                    <span className="text-sm text-stone">{a.applicationNo}</span>
                    <StatusBadge kind="application" status={a.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-stone">No tender applications yet.</p>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="display text-2xl text-forest">Contact</h2>
            {dueBy && ["submitted", "under_review"].includes(status) ? (
              <p className={`mt-2 ${profile?.firstContactedAt ? "text-stone" : "font-semibold text-saffron-2"}`}>
                {profile?.firstContactedAt
                  ? `First contacted ${formatDateTime(profile.firstContactedAt)}.`
                  : `Reply due by ${formatDate(dueBy)}.`}
              </p>
            ) : null}
            {profile?.preferredContact.length ? (
              <p className="mt-1 text-sm text-stone">Prefers: {profile.preferredContact.join(", ")}</p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${phone}`} className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 font-semibold text-paper hover:bg-leaf">
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a href={`https://wa.me/${digits(wa)}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 font-semibold text-paper hover:bg-leaf">
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
              <a href={`mailto:${user.email}?subject=${encodeURIComponent(`Your registration ${profile?.registrationNo ?? ""}`)}`} className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 font-semibold text-paper hover:bg-leaf">
                <Mail className="h-4 w-4" aria-hidden /> Email
              </a>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <ContactForm userId={user.id} />
            </div>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">Review</h2>
            <div className="mt-4">
              <RegistrationStatusForm userId={user.id} status={status} />
            </div>
          </Card>
          <Card>
            <h2 className="display text-2xl text-forest">History</h2>
            <div className="mt-4">
              <NoteForm userId={user.id} />
            </div>
            <div className="mt-6">
              <ActivityLog items={log} />
            </div>
          </Card>
          {me && me.id !== user.id ? (
            <Card>
              <h2 className="display text-2xl text-forest">Account</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <form action={setAccountAccess}>
                  <input type="hidden" name="userId" value={user.id} />
                  <input type="hidden" name="access" value={user.disabled ? "enable" : "disable"} />
                  <button type="submit" className="rounded-full border-2 border-red-700 px-4 py-2 font-semibold text-red-800 hover:bg-red-700 hover:text-white">
                    {user.disabled ? "Enable account" : "Disable account"}
                  </button>
                </form>
                <form action={setAccountAccess}>
                  <input type="hidden" name="userId" value={user.id} />
                  <input type="hidden" name="access" value={user.role === "admin" ? "make-vendor" : "make-admin"} />
                  <button type="submit" className="rounded-full border-2 border-forest px-4 py-2 font-semibold text-forest hover:bg-forest hover:text-paper">
                    {user.role === "admin" ? "Remove admin rights" : "Make admin"}
                  </button>
                </form>
              </div>
            </Card>
          ) : null}
        </div>
      </div>
    </>
  );
}
