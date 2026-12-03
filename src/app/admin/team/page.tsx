import type { Metadata } from "next";
import { Suspense } from "react";
import { Card, Loading, PageTitle } from "@/components/portal/Shell";
import { listAdmins } from "@/lib/server/admin-data";
import { formatDateTime } from "@/lib/portal";

export const metadata: Metadata = { title: "Admin team" };

export default function TeamPage() {
  return (
    <>
      <PageTitle
        title="Admin team"
        intro="People who can review registrations and manage tenders. To add someone, ask them to create an account, then open their registration and choose Make admin."
      />
      <Suspense fallback={<Loading />}>
        <Admins />
      </Suspense>
    </>
  );
}

async function Admins() {
  const admins = await listAdmins();
  return (
    <Card className="max-w-3xl">
      <ul className="divide-y divide-line">
        {admins.map((a) => (
          <li key={a.id} className="py-3">
            <span className="block font-semibold text-forest">{a.name}</span>
            <span className="text-sm break-all text-stone">
              {a.email} · {a.lastLoginAt ? `last in ${formatDateTime(a.lastLoginAt)}` : "never logged in"}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
