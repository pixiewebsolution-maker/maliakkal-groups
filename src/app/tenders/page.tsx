import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { VendorButtons } from "@/components/VendorButtons";
import { OpenTenders, TenderCard } from "@/components/TenderList";
import { getPastTenders } from "@/lib/server/data";
import { REPLY_DAYS, tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tenders",
  description: "Open tenders from Maliakkal Groups: Food (Ready to Eat & Drink) from FPO (Farmer Producer Organisations), raw materials for Foods (Ready to Cook), and electricity, water, land, vehicles, machinery and more. Register as a vendor and apply online.",
  alternates: { canonical: "/tenders" },
};

export default function TendersPage() {
  return (
    <>
      <section className="container-x pt-10 pb-10 md:pt-16">
        <h1 className="rise display max-w-[16ch] text-[clamp(3rem,8vw,6rem)] text-forest">Tenders</h1>
        <p className="rise-1 mt-5 max-w-[60ch] text-lg text-stone">
          We buy our five Food (Ready to Eat & Drink) products from FPO (Farmer Producer Organisations), raw materials for Foods (Ready to Cook) from farmers
          and suppliers, and everything else our projects need, such as electricity, water, land, vehicles and machinery,
          from other registered vendors. Purchase orders are paid by 100% inland letter of credit (LC). Register once, then apply for any open
          tender. We reply to every application within {REPLY_DAYS} days.
        </p>
        <div className="rise-2 mt-7 flex flex-wrap gap-3">
          <VendorButtons page="tenders" />
        </div>
        <p className="rise-2 mt-6 text-stone">
          Each kind of tender has its own page and terms:
        </p>
        <ol className="rise-2 mt-2 list-decimal space-y-1 pl-6 text-stone marker:font-semibold marker:text-forest">
          {Object.values(tenderTracks).map((t) => (
            <li key={t.key}>
              <Link href={t.href} className="font-semibold text-forest underline decoration-leaf underline-offset-4">{t.name}</Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pb-20">
        <h2 className="display text-4xl text-forest">Open now</h2>
        <Suspense fallback={<p className="mt-4 text-stone">Loading tenders…</p>}>
          <OpenTenders />
        </Suspense>
        <Suspense fallback={null}>
          <PastList />
        </Suspense>
      </section>
    </>
  );
}

async function PastList() {
  // Rendered per request (from the cache), so building the site never needs the database.
  await connection();
  const past = await getPastTenders().catch(() => null);
  if (!past?.length) return null;
  return (
    <>
      <h2 className="display mt-16 text-4xl text-forest">Closed tenders</h2>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {past.map((t) => (
          <TenderCard key={t.id} t={t} />
        ))}
      </ul>
    </>
  );
}
