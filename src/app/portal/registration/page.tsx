import type { Metadata } from "next";
import { Suspense } from "react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { RegistrationForm } from "@/components/portal/RegistrationForm";
import { DocumentsPanel, DocumentList } from "@/components/portal/Documents";
import { RegistrationSummary } from "@/components/portal/RegistrationSummary";
import { canEditRegistration, getMyRegistration } from "@/lib/server/data";
import { profileToValues } from "@/lib/profile-values";
import { registrationStatuses, requiredDocuments } from "@/lib/portal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "My registration" };

export default function RegistrationPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Registration />
    </Suspense>
  );
}

async function Registration() {
  const { user, profile, referees, documents } = await getMyRegistration();
  const status = profile?.status ?? "draft";
  const editable = canEditRegistration(status);
  const docs = documents.map((d) => ({ ...d, createdAt: d.createdAt.toISOString() }));

  return (
    <>
      <PageTitle
        title="Vendor registration"
        intro={
          editable
            ? "Fill in each section, upload your documents, then submit. You can save and come back any time."
            : registrationStatuses[status]?.text
        }
      >
        <StatusBadge kind="registration" status={status} />
      </PageTitle>

      {profile?.reviewNote && (status === "needs_changes" || status === "rejected") ? (
        <Card className="mb-6 border-saffron/40 bg-saffron/8">
          <h2 className="font-semibold text-forest">Note from our team</h2>
          <p className="mt-1 whitespace-pre-line text-forest">{profile.reviewNote}</p>
        </Card>
      ) : null}

      {editable ? (
        <div className="space-y-6">
          <DocumentsPanel docs={docs} required={requiredDocuments(profile ?? {})} editable />
          <RegistrationForm initial={profileToValues(profile, referees, user)} />
        </div>
      ) : (
        <div className="space-y-6">
          <RegistrationSummary profile={profile!} referees={referees} />
          <Card>
            <h2 className="display text-3xl text-forest">Documents</h2>
            <div className="mt-4">
              <DocumentList docs={docs} canDelete={false} />
            </div>
          </Card>
          <p className="text-stone">
            Need to change something? Call or WhatsApp {site.phone} and quote {profile?.registrationNo}.
          </p>
        </div>
      )}
    </>
  );
}
