import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { RequestDetail } from "@/components/admin/RequestDetail";
import { getAdvisor } from "@/lib/server/admin-data";
import { advisorCategories, advisorDivisions, formatDateTime, type AdvisorCategory, type AdvisorDivision } from "@/lib/portal";

export const metadata: Metadata = { title: "Advisory Board registration" };

export default function AdvisorAdminPage({ params }: PageProps<"/admin/advisory/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: PageProps<"/admin/advisory/[id]">["params"] }) {
  const { id } = await params;
  const a = await getAdvisor(id);
  if (!a) notFound();
  const photo = a.documents.find((d) => d.kind === "profile_photo");
  return (
    <>
      <Link href="/admin/advisory" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All Advisory Board registrations
      </Link>
      <div className="mt-4">
        <PageTitle title={a.name} intro={`${a.registrationNo} · registered ${formatDateTime(a.createdAt)}`}>
          <StatusBadge kind="request" status={a.status} />
        </PageTitle>
      </div>
      <RequestDetail
        kind="advisor"
        id={a.id}
        status={a.status}
        adminNote={a.adminNote}
        reviewedAt={a.reviewedAt}
        reviewerName={a.reviewerName}
        name={a.name}
        phone={a.phone}
        email={a.email}
        registrationNo={a.registrationNo}
        rows={[
          ["Mobile", a.phone],
          ["Email", a.email ?? "Not given"],
          ["Division", a.division ? advisorDivisions[a.division as AdvisorDivision] : "Not chosen (registered before divisions)"],
          ["Advisor category", a.category === "other" ? `Other: ${a.categoryOther ?? ""}` : advisorCategories[a.category as AdvisorCategory]],
          ["Educational qualification", a.qualification],
          ["Terms and conditions", a.termsAccepted ? "Accepted" : "Not accepted"],
        ]}
        docs={a.documents}
        aside={
          photo ? (
            <Card>
              <h2 className="display text-2xl text-forest">Photograph</h2>
              {/* eslint-disable-next-line @next/next/no-img-element -- private file, served after an admin check */}
              <img src={`/api/files/${photo.id}`} alt={`Photograph of ${a.name}`} className="mt-4 aspect-[4/5] w-full max-w-[16rem] rounded-2xl bg-paper object-cover" />
            </Card>
          ) : null
        }
      />
    </>
  );
}
