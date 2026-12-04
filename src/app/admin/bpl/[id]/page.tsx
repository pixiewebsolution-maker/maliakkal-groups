import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { RequestDetail } from "@/components/admin/RequestDetail";
import { getBpl } from "@/lib/server/admin-data";
import { bplProofs, formatDateTime, type BplProof } from "@/lib/portal";

export const metadata: Metadata = { title: "BPL family" };

export default function BplFamilyAdminPage({ params }: PageProps<"/admin/bpl/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: PageProps<"/admin/bpl/[id]">["params"] }) {
  const { id } = await params;
  const b = await getBpl(id);
  if (!b) notFound();
  return (
    <>
      <Link href="/admin/bpl" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All BPL families
      </Link>
      <div className="mt-4">
        <PageTitle title={b.headName} intro={`${b.registrationNo} · registered ${formatDateTime(b.createdAt)}`}>
          <StatusBadge kind="request" status={b.status} />
        </PageTitle>
      </div>
      <RequestDetail
        kind="bpl"
        id={b.id}
        status={b.status}
        adminNote={b.adminNote}
        reviewedAt={b.reviewedAt}
        reviewerName={b.reviewerName}
        name={b.headName}
        phone={b.phone}
        email={b.email}
        registrationNo={b.registrationNo}
        rows={[
          ["Mobile", b.phone],
          ["Email", b.email ?? "Not given"],
          ["People in the family", String(b.familyMembers)],
          ["Proof", bplProofs[b.proofType as BplProof]],
          ["Card or certificate number", b.proofNumber ?? "Not given"],
          ["Address", `${b.address}\n${b.district}, ${b.state} ${b.pincode}`],
          ["Church", b.churchName],
          ["Notes from the family", b.notes],
          ["Declaration", b.declarationAccepted ? "Confirmed the details are true" : "Not confirmed"],
        ]}
        docs={b.documents}
      />
    </>
  );
}
