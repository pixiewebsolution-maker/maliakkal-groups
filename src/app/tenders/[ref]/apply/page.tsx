import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ApplyForm } from "@/components/portal/ApplyForm";
import { Loading } from "@/components/portal/Shell";
import { requireUser } from "@/lib/server/auth";
import { canApply, getMyTenderState, getPublicTender } from "@/lib/server/data";
import { formatDateTime } from "@/lib/portal";
import { razorpayEnabled } from "@/lib/server/razorpay";

export const metadata: Metadata = { title: "Apply for tender", robots: { index: false } };

export default function ApplyPage({ params }: PageProps<"/tenders/[ref]/apply">) {
  return (
    <section className="container-x pt-10 pb-20 md:pt-16">
      <Suspense fallback={<Loading />}>
        <Apply params={params} />
      </Suspense>
    </section>
  );
}

async function Apply({ params }: { params: PageProps<"/tenders/[ref]/apply">["params"] }) {
  const { ref } = await params;
  const refNo = decodeURIComponent(ref);
  await requireUser(`/tenders/${refNo}/apply`);
  const data = await getPublicTender(refNo);
  if (!data) notFound();
  const t = data.tender;
  const s = await getMyTenderState(t.id);
  if (s.signedIn && s.application) redirect(`/portal/applications/${s.application.id}`);
  if (!data.isOpen || !s.signedIn || s.role === "admin" || !canApply(s.registration)) redirect(`/tenders/${refNo}`);

  return (
    <>
      <Link href={`/tenders/${refNo}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        Back to the tender
      </Link>
      <h1 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)] text-forest">Apply: {t.title}</h1>
      <p className="mt-2 text-stone">
        {t.referenceNo}. Applications close {formatDateTime(t.closingDate)}. You can apply once per tender.
      </p>
      <div className="mt-8 max-w-4xl">
        <ApplyForm tenderId={t.id} category={t.category} emdAmount={t.emdAmount} bgPercent={t.bgPercent} completionDays={t.completionDays} feeOnline={razorpayEnabled()} />
      </div>
    </>
  );
}
