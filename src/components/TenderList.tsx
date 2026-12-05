import Link from "next/link";
import { connection } from "next/server";
import { CalendarClock, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getOpenTenders } from "@/lib/server/data";
import { formatDate, formatRupees, productCategories, type ProductCategory } from "@/lib/portal";
import type { Tender } from "@/db/schema";

export function TenderCard({ t }: { t: Tender & { displayStatus: string } }) {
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

/** Open tenders, optionally only those in some categories. Wrap it in Suspense. */
export async function OpenTenders({ categories }: { categories?: readonly ProductCategory[] }) {
  // Rendered per request (from the cache), so building the site never needs the database.
  await connection();
  const all = await getOpenTenders().catch((err) => {
    console.error("[tenders] could not load:", err);
    return null;
  });
  if (!all) return <p className="mt-6 rounded-[1.5rem] bg-paper-2 p-6 text-forest">Tenders couldn&apos;t load just now. Please refresh in a moment.</p>;
  const open = categories ? all.filter((t) => categories.includes(t.category)) : all;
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
