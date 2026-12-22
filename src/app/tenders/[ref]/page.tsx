import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { FileText } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { getMyTenderState, getPublicTender, canApply } from "@/lib/server/data";
import { APPLICATION_FEE, formatBytes, formatDate, formatDateTime, formatPaise, formatRupees, productCategories, trackFor, type ProductCategory } from "@/lib/portal";

export const metadata: Metadata = { title: "Tender" };

export default function TenderPage({ params }: PageProps<"/tenders/[ref]">) {
  return (
    <section className="container-x pt-10 pb-20 md:pt-16">
      <Link href="/tenders" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
        All tenders
      </Link>
      <Suspense fallback={<p className="mt-8 text-stone">Loading tender…</p>}>
        <Detail params={params} />
      </Suspense>
    </section>
  );
}

async function Detail({ params }: { params: PageProps<"/tenders/[ref]">["params"] }) {
  const { ref } = await params;
  await connection(); // per request: the build must never query the database
  const data = await getPublicTender(decodeURIComponent(ref));
  if (!data) notFound();
  const { tender: t, docs, isOpen: open, opensLater: notYet } = data;

  const facts: [string, string | null][] = [
    ["Reference", t.referenceNo],
    ["Category", productCategories[t.category]],
    ["Quantity", t.quantity],
    ["Location", t.location],
    ["Estimated value", formatRupees(t.estimatedValue) || null],
    ["EMD", formatRupees(t.emdAmount) || null],
    ["Bank guarantee", t.bgPercent ? `${Number(t.bgPercent)}% of the order value` : null],
    ["Time to finish", t.completionDays ? `Within ${t.completionDays} days of the purchase order` : null],
    ["Payment", t.paymentTerms],
    ["Opens", t.openingDate ? formatDate(t.openingDate) : null],
    ["Closes", formatDateTime(t.closingDate)],
  ];

  return (
    <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge kind="tender" status={open ? "open" : t.status === "open" ? "closed" : t.status} />
          <span className="text-stone">{t.referenceNo}</span>
        </div>
        <h1 className="display mt-3 text-[clamp(2.6rem,6vw,4.8rem)] text-forest">{t.title}</h1>
        <p className="mt-4 text-lg text-stone">{t.summary}</p>
        <div className="mt-8 max-w-[70ch] whitespace-pre-line text-ink">{t.description}</div>
        {t.eligibility ? (
          <>
            <h2 className="display mt-10 text-3xl text-forest">Who can apply</h2>
            <div className="mt-3 max-w-[70ch] whitespace-pre-line">{t.eligibility}</div>
          </>
        ) : null}
        {docs.length ? (
          <>
            <h2 className="display mt-10 text-3xl text-forest">Tender documents</h2>
            <ul className="mt-4 space-y-2">
              {docs.map((d) => (
                <li key={d.id}>
                  <a href={`/api/files/${d.id}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-forest underline decoration-leaf underline-offset-4">
                    <FileText className="h-4 w-4" aria-hidden />
                    {d.label || d.originalName}
                    <span className="font-normal text-stone">({formatBytes(d.size)})</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>

      <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[1.5rem] border border-line bg-paper-2 p-6">
          <dl className="space-y-3">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-stone">{k}</dt>
                  <dd className="font-semibold text-forest">{v}</dd>
                </div>
              ))}
          </dl>
        </div>
        <div className="rounded-[1.5rem] bg-forest p-6 text-paper">
          <Suspense fallback={<p>Checking your account…</p>}>
            <ApplyBox tenderId={t.id} refNo={t.referenceNo} category={t.category} open={open} opensOn={notYet ? formatDateTime(t.openingDate) : null} />
          </Suspense>
        </div>
      </aside>
    </div>
  );
}

async function ApplyBox({ tenderId, refNo, category, open, opensOn }: { tenderId: string; refNo: string; category: ProductCategory; open: boolean; opensOn: string | null }) {
  const s = await getMyTenderState(tenderId);
  if (s.signedIn && s.application) {
    const unpaid = s.application.status === "payment_pending";
    return (
      <>
        <p className="text-lg font-semibold">
          {unpaid ? `Your application ${s.application.applicationNo} is saved. Pay the fee to send it.` : `You've applied: ${s.application.applicationNo}`}
        </p>
        <ButtonLink href={`/portal/applications/${s.application.id}`} variant="light" className="mt-4">
          {unpaid ? "Pay the fee" : "View your application"}
        </ButtonLink>
      </>
    );
  }
  if (opensOn) return <p className="text-lg font-semibold">Applications open on {opensOn}.</p>;
  if (!open) return <p className="text-lg font-semibold">This tender is closed for applications.</p>;
  if (!s.signedIn) {
    return (
      <>
        <p className="text-lg font-semibold">Register as a vendor to apply.</p>
        <p className="mt-1 text-paper/80">It takes about 15 minutes, with your documents ready.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink href="/register" variant="light">Register</ButtonLink>
          <ButtonLink href={`/login?next=${encodeURIComponent(`/tenders/${refNo}/apply`)}`} variant="outline-light">Log in</ButtonLink>
        </div>
      </>
    );
  }
  if (s.role === "admin") return <p className="text-lg font-semibold">You&apos;re signed in as an admin. Vendors apply here.</p>;
  if (!canApply(s.registration)) {
    return (
      <>
        <p className="text-lg font-semibold">
          {s.registration === "rejected" ? "Your registration was not approved." : "Finish and submit your vendor registration first."}
        </p>
        <ButtonLink href="/portal/registration" variant="light" className="mt-4">
          Go to my registration
        </ButtonLink>
      </>
    );
  }
  return (
    <>
      <p className="text-lg font-semibold">You can apply for this tender.</p>
      <p className="mt-1 text-paper/80">Application fee: {formatPaise(APPLICATION_FEE.base)} (Except Transport and Taxes) + {APPLICATION_FEE.gstRate}% GST ({formatPaise(APPLICATION_FEE.total)}), paid online.</p>
      <p className="mt-2 text-paper/80">
        Read the{" "}
        <Link href={`${trackFor(category).href}#terms`} className="font-semibold text-paper underline decoration-lime underline-offset-4">
          terms for {trackFor(category).short}
        </Link>{" "}
        before you apply.
      </p>
      <ButtonLink href={`/tenders/${refNo}/apply`} variant="light" className="mt-4">
        Apply now
      </ButtonLink>
    </>
  );
}
