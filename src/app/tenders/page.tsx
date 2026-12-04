import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CalendarClock, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getOpenTenders, getPastTenders } from "@/lib/server/data";
import { REPLY_DAYS, formatDate, formatRupees, productCategories } from "@/lib/portal";
import type { Tender } from "@/db/schema";

export const metadata: Metadata = {
  title: "Tenders",
  description: "Open tenders from Maliakkal Groups for edible products, and fuel and energy. Register as a vendor and apply online.",
  alternates: { canonical: "/tenders" },
};

export default function TendersPage() {
  return (
    <>
      <section className="container-x pt-10 pb-10 md:pt-16">
        <h1 className="rise display max-w-[16ch] text-[clamp(3rem,8vw,6rem)] text-forest">Tenders</h1>
        <p className="rise-1 mt-5 max-w-[60ch] text-lg text-stone">
          We buy edible products, and fuel and energy, from Farmer Producer Organisations (FPOs), farmers&apos; groups and registered vendors.
          Purchase orders are paid by 100% inland letter of credit (LC). Register once, then apply for any open
          tender. We reply to every application within {REPLY_DAYS} days.
        </p>
        <div className="rise-2 mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/register">Register as a vendor</ButtonLink>
          <ButtonLink href="/login" variant="outline">Log in</ButtonLink>
        </div>
      </section>

      <section className="container-x pb-20">
        <h2 className="display text-4xl text-forest">Open now</h2>
        <Suspense fallback={<p className="mt-4 text-stone">Loading tenders…</p>}>
          <OpenList />
        </Suspense>
        <Suspense fallback={null}>
          <PastList />
        </Suspense>
      </section>
    </>
  );
}

function TenderCard({ t }: { t: Tender & { displayStatus: string } }) {
  return (
    <li>
      <Link href={`/tenders/${encodeURIComponent(t.referenceNo)}`} className="lift group flex h-full flex-col rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-stone">{t.referenceNo}</span>
          <StatusBadge kind="tender" status={t.displayStatus} />
        </div>
        <h3 className="mt-3 text-xl font-semibold text-forest group-hover:text-leaf">{t.title}</h3>
        <p className="mt-2 flex-1 text-stone">{t.summary}</p>
        <dl className="mt-5 grid gap-2 text-sm text-forest sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-leaf" aria-hidden />
            <dt className="sr-only">Closes</dt>
            <dd>Closes {formatDate(t.closingDate)}</dd>
          </div>
          {t.location ? (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-leaf" aria-hidden />
              <dt className="sr-only">Location</dt>
              <dd>{t.location}</dd>
            </div>
          ) : null}
          <div>
            <dt className="inline text-stone">Category: </dt>
            <dd className="inline">{productCategories[t.category]}</dd>
          </div>
          {t.emdAmount ? (
            <div>
              <dt className="inline text-stone">EMD: </dt>
              <dd className="inline">{formatRupees(t.emdAmount)}</dd>
            </div>
          ) : null}
        </dl>
      </Link>
    </li>
  );
}

async function OpenList() {
  // Rendered per request (from the cache), so building the site never needs the database.
  await connection();
  const open = await getOpenTenders().catch((err) => {
    console.error("[tenders] could not load:", err);
    return null;
  });
  if (!open) return <p className="mt-6 rounded-[1.5rem] bg-paper-2 p-6 text-forest">Tenders couldn&apos;t load just now. Please refresh in a moment.</p>;
  if (!open.length) {
    return (
      <p className="mt-4 max-w-[60ch] rounded-[1.5rem] bg-water p-6 text-forest">
        No tenders are open right now. Register as a vendor now, and you&apos;ll be ready to apply as soon as the next
        one opens.
      </p>
    );
  }
  return (
    <ul className="mt-6 grid gap-5 md:grid-cols-2">
      {open.map((t) => (
        <TenderCard key={t.id} t={t} />
      ))}
    </ul>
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
