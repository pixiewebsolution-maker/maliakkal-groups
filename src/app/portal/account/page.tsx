import type { Metadata } from "next";
import { Suspense } from "react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { ChangePasswordForm } from "@/components/portal/ChangePasswordForm";
import { requireUser } from "@/lib/server/auth";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <>
      <PageTitle title="Account" />
      <Suspense fallback={<Loading />}>
        <Details />
      </Suspense>
      <Card className="mt-6 max-w-2xl">
        <h2 className="display text-3xl text-forest">Change password</h2>
        <div className="mt-5">
          <ChangePasswordForm />
        </div>
      </Card>
    </>
  );
}

async function Details() {
  const user = await requireUser("/portal/account");
  return (
    <Card className="max-w-2xl">
      <dl className="grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-stone">Name</dt>
          <dd className="font-semibold text-forest">{user.name}</dd>
        </div>
        <div>
          <dt className="text-sm text-stone">Email (log in)</dt>
          <dd className="font-semibold break-all text-forest">{user.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-stone">Mobile</dt>
          <dd className="font-semibold text-forest">{user.phone}</dd>
        </div>
        <div>
          <dt className="text-sm text-stone">Account type</dt>
          <dd className="font-semibold text-forest">{user.role === "admin" ? "Administrator" : "Vendor"}</dd>
        </div>
      </dl>
      <p className="mt-5 text-sm text-stone">To change your name or email, call or WhatsApp {site.phone}.</p>
    </Card>
  );
}
