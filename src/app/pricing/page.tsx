import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalLink } from "@/components/LegalPage";
import { foodRange, site } from "@/lib/site";
import { ADVISORY_FEE, APPLICATION_FEE, formatPaise } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Prices for ${site.name}: Food & Foods packages, tender application fees, Advisory Board registration and annual maintenance.`,
  alternates: { canonical: "/pricing" },
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** A two-column price table: what you pay for, and the price. `note` goes in brackets beside the word Price. */
function PriceTable({ rows, note }: { rows: [string, string][]; note?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-base">
        <thead>
          <tr className="border-b-2 border-forest/30 text-forest">
            <th scope="col" className="py-2 pr-4 font-semibold">Item</th>
            <th scope="col" className="py-2 text-right font-semibold">
              Price{note ? <span className="block text-sm font-normal text-stone sm:ml-1 sm:inline">{note}</span> : null}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line align-top">
          {rows.map(([item, price]) => (
            <tr key={item}>
              <th scope="row" className="py-3 pr-4 font-normal">{item}</th>
              <td className="py-3 text-right font-semibold whitespace-nowrap text-forest tabular-nums">{price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PricingPage() {
  const fee = APPLICATION_FEE;
  const foods = foodRange.foods;
  return (
    <LegalPage
      title="Pricing"
      updated="December 2026"
      intro={
        <p>
          These are the prices for everything you can buy or pay for from {site.legalName} (trading as {site.name}).
          All prices are in Indian Rupees (₹). With One Nation One Price (Except Transport and Taxes), Food &amp; Foods cost the same everywhere.
        </p>
      }
      sections={[
        {
          title: "Food (Ready to Eat & Drink)",
          body: (
            <>
              <p>
                Everything in one kit. To eat: noodles, dehydrated vegetable pickle and dehydrated mixed fruits. To
                drink: herbal immunity tea and herbal black coffee (made from dried jackfruit seeds).
              </p>
              <PriceTable
                note="(Except Transport and Taxes)"
                rows={[
                  ["Each product (MRP)", rupees(foodRange.itemPrice)],
                  [`${foodRange.readyToEat.length} packs × ${rupees(foodRange.itemPrice)}`, rupees(foodRange.itemPrice * 5)],
                  ["Packing materials", rupees(foodRange.bucketPrice)],
                  ["Full package (one kit)", rupees(foodRange.price)],
                  ["Full package for registered BPL families", rupees(foodRange.bplPrice)],
                ]}
              />
            </>
          ),
        },
        {
          title: "Foods (Ready to Cook)",
          body: (
            <>
              <p>
                Raw material for Foods: dehydrated items of {foods.weight} each: mixed millets and pulses, mixed rice (including black rice and
                Rakthashali), vegetables and fruits.
              </p>
              <PriceTable
                note="(Except Transport and Taxes)"
                rows={[
                  [`Each item (${foods.weight})`, rupees(foods.itemPrice)],
                  [`${foodRange.readyToCook.length} packs × ${rupees(foods.itemPrice)}`, rupees(foods.itemPrice * 4)],
                  ["Packing materials", rupees(foods.bucketPrice)],
                  ["Full package (one kit)", rupees(foods.price)],
                  ["Full package for registered BPL families", rupees(foods.bplPrice)],
                ]}
              />
            </>
          ),
        },
        {
          title: "Tender application fee",
          body: (
            <>
              <p>Paid online for each tender application.</p>
              <PriceTable
                rows={[
                  ["Application fee (Except Transport and Taxes)", formatPaise(fee.base)],
                  [`GST (${fee.gstRate}%)`, formatPaise(fee.gst)],
                  ["Total for each application", formatPaise(fee.total)],
                ]}
              />
            </>
          ),
        },
        {
          title: "Registrations",
          body: (
            <PriceTable
              rows={[
                ["Trust Advisory Board registration, paid on enrolment (Except Transport and Taxes)", ADVISORY_FEE],
                ["BPL family registration", "No charge"],
                ["Vendor registration on the tender portal", "No charge"],
              ]}
            />
          ),
        },
        {
          title: "Product service",
          body: (
            <PriceTable
              rows={[
                ["Annual maintenance contract, for one year, including GST", "₹4,999"],
                ["Paid service visit, without warranty or maintenance", "Actual cost of the visit and repair, agreed before work starts"],
              ]}
            />
          ),
        },
        {
          title: "Machines and donations",
          body: (
            <p>
              AWG water machines and the E-Generator are made to order: we send a written quote for your model before
              you pay. Donations can be of any amount you choose.
            </p>
          ),
        },
        {
          title: "Paying, refunds and delivery",
          body: (
            <>
              <p>
                You can pay online through Razorpay by card, UPI, net banking or wallet. See our{" "}
                <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link>,{" "}
                <Link href="/shipping" className={legalLink}>Shipping &amp; Delivery Policy</Link> and{" "}
                <Link href="/terms" className={legalLink}>Terms &amp; Conditions</Link>.
              </p>
              <LegalContact />
            </>
          ),
        },
      ]}
    />
  );
}
