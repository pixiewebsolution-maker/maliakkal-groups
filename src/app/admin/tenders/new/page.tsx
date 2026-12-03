import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageTitle, Loading } from "@/components/portal/Shell";
import { TenderForm } from "@/components/admin/TenderForm";
import { requireAdmin } from "@/lib/server/auth";

export const metadata: Metadata = { title: "New tender" };

export default function NewTenderPage() {
  return (
    <>
      <Link href="/admin/tenders" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All tenders
      </Link>
      <div className="mt-4">
        <PageTitle title="New tender" intro="Fill in the details, then publish it so vendors can apply, or save it as a draft to finish later." />
      </div>
      <Suspense fallback={<Loading />}>
        <Guarded />
      </Suspense>
    </>
  );
}

async function Guarded() {
  await requireAdmin();
  return <TenderForm initial={{ status: "draft" }} />;
}
