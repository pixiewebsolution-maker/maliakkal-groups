import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalLink } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { ADVISORY_FEE_TEXT, FEE_TEXT } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms for using the ${site.name} website, the tender portal, registrations, orders, donations and online payments.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      intro={
        <>
          <p>
            This website, www.maliakkalgroup.com, is owned and run by <strong>{site.legalName}</strong>, trading as{" "}
            {site.name}, with its registered office at {site.address.lines.join(", ")}.
          </p>
          <p>
            In these terms, “we”, “us” and “our” mean {site.legalName}, and “you” means anyone who visits or uses this
            website, registers on it, or pays us through it. By using the website you agree to these terms, our{" "}
            <Link href="/privacy" className={legalLink}>Privacy Policy</Link> and our{" "}
            <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link>. If you do not agree,
            please do not use the website.
          </p>
        </>
      }
      sections={[
        {
          title: "Words used in these terms",
          body: (
            <ul>
              <li>
                <strong>Food (Ready to Eat &amp; Drink)</strong> means our packed products: noodles, vegetable pickle and
                dehydrated mixed fruits to eat, and herbal immunity tea and herbal black coffee to drink.
              </li>
              <li>
                <strong>Foods (Ready to Cook)</strong> means the raw material for Foods: mixed millets and pulses, mixed
                rice, dehydrated vegetables and dehydrated fruits, 1 kg each.
              </li>
              <li>
                <strong>Package</strong> means all the products of Food or of Foods, given together as one kit.
              </li>
              <li>
                <strong>FPO</strong> means a Farmer Producer Organisation. Our Food and Foods tenders are only for Farmer Producer Organisations (FPO).
              </li>
              <li>
                <strong>Tender</strong> means our invitation to supply goods or services, published on this website.
                Applying for a tender is the only way to supply us.
              </li>
              <li>
                <strong>Vendor</strong> means a Farmer Producer Organisation (FPO), company, firm or person registered on our Tender Registration page.
              </li>
              <li>
                <strong>BPL family</strong> means a family below the poverty line that has registered with us and whose
                documents we have verified.
              </li>
            </ul>
          ),
        },
        {
          title: "Who can use the website",
          body: (
            <p>
              You must be at least 18 years old and able to enter into a legally binding contract under Indian law to
              register, apply for a tender, place an order or make a payment. If you act for an organisation, such as an
              FPO (Farmer Producer Organisation), company or firm, you confirm that you are allowed to act for it.
            </p>
          ),
        },
        {
          title: "What we offer",
          body: (
            <>
              <p>Through this website you can:</p>
              <ul>
                <li>register as a vendor and apply for our tenders</li>
                <li>register for the Trust Advisory Board</li>
                <li>register a family below the poverty line (BPL) for the special Food &amp; Foods price</li>
                <li>order Food (Ready to Eat &amp; Drink) and Foods (Ready to Cook) packages</li>
                <li>register for product service and annual maintenance</li>
                <li>donate towards our Food, Foods, Power and Water projects</li>
              </ul>
              <p>
                The current prices are listed on our <Link href="/pricing" className={legalLink}>Pricing</Link> page.
              </p>
            </>
          ),
        },
        {
          title: "Accounts and the information you give",
          body: (
            <>
              <p>
                The information you give us when you register, apply or order must be true, complete and up to date.
                Keep your password private: you are responsible for everything done through your account. Tell us at
                once if you think someone else has used it.
              </p>
              <p>
                We may check the documents you upload. We may reject or cancel a registration, application or order
                that contains false or misleading information.
              </p>
            </>
          ),
        },
        {
          title: "Prices and payments",
          body: (
            <>
              <p>
                All prices are in Indian Rupees (₹). Where GST applies, the price shown says whether it is included.
                Food &amp; Foods prices are (Except Transport and Taxes).
                We try to keep every price on the website correct; if a price is shown wrongly, we will tell you before
                we accept your payment or order, and you can cancel.
              </p>
              <p>
                Online payments are processed by Razorpay, a payment gateway regulated by the Reserve Bank of India. You
                can pay by debit or credit card, UPI, net banking or a wallet, as Razorpay offers them. Your card, UPI and
                bank details go straight to Razorpay; we never see or store them. We receive only a payment reference,
                the amount and whether the payment succeeded.
              </p>
              <p>
                A payment is complete only when Razorpay confirms it to us. If money leaves your account but we do not
                receive the confirmation, see our{" "}
                <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link>.
              </p>
            </>
          ),
        },
        {
          title: "Tenders",
          body: (
            <>
              <p>
                Each tender application costs {FEE_TEXT}, paid online. The fee covers checking your application and
                is not refunded, except as our{" "}
                <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link> says.
              </p>
              <p>
                Insurance is compulsory for everyone who applies for a tender. You must insure everything connected with
                your work for us: your farmers, your workers, your machinery and equipment, your premises, your materials
                and stock, and goods on the way to us. You arrange and pay for this insurance yourself.
              </p>
              <p>
                Each kind of tender has its own terms and conditions, shown on its page and accepted when you apply. If
                those terms and these terms differ, the tender&apos;s own terms apply to that tender. Paying the fee does
                not guarantee that your application will be accepted. Our decision on every application is final.
              </p>
            </>
          ),
        },
        {
          title: "Advisory Board and BPL family registrations",
          body: (
            <>
              <p>
                Trust Advisory Board registration has a non-refundable fee of {ADVISORY_FEE_TEXT}, paid on enrolment after we
                confirm your application. Registering or paying does not guarantee a position on the Board.
              </p>
              <p>
                There is no charge to register a BPL family. Once we have checked your documents and approved the
                registration, the family can buy the full Food (Ready to Eat &amp; Drink) package for ₹24 (Except Transport and Taxes) and the full
                Foods (Ready to Cook) package for ₹124 (Except Transport and Taxes).
              </p>
            </>
          ),
        },
        {
          title: "Orders of Food & Foods",
          body: (
            <p>
              An order is accepted when we confirm it to you. We may decline an order, for example when stock is not
              available or a delivery address cannot be reached; if you have already paid, we refund you in full.
              Delivery is covered by our{" "}
              <Link href="/shipping" className={legalLink}>Shipping &amp; Delivery Policy</Link>, and cancellations and
              returns by our <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link>.
            </p>
          ),
        },
        {
          title: "Donations",
          body: (
            <p>
              Donations are voluntary and are used for our Food, Foods, Power and Water projects for families in need.
              A donation is not a payment for goods or services and does not give you any shares, ownership or return.
              Donations are not refunded, except for mistakes described in our{" "}
              <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link>.
            </p>
          ),
        },
        {
          title: "Use of content",
          body: (
            <p>
              All logos, brands, names, text, pictures and other content on this website belong to {site.legalName} or
              are used with permission. You may not copy, change, sell or publish them for any public or commercial
              purpose without our written permission.
            </p>
          ),
        },
        {
          title: "Rules for using the website",
          body: (
            <>
              <p>You must not:</p>
              <ul>
                <li>access accounts or data you are not allowed to use</li>
                <li>probe, scan or test the website for weaknesses, or try to break its security</li>
                <li>interfere with the website or its use by others</li>
                <li>upload anything illegal, harmful, false, defamatory or that infringes someone else&apos;s rights</li>
                <li>use the website to send spam</li>
              </ul>
              <p>We may suspend or close an account that breaks these rules, and may take legal action.</p>
            </>
          ),
        },
        {
          title: "Liability",
          body: (
            <>
              <p>
                We work to keep the website accurate and available, but we do not promise that it will always be
                available or free of errors. To the extent the law allows, we are not liable for indirect or
                consequential losses that arise from using, or being unable to use, the website.
              </p>
              <p>
                Our total liability to you for any claim is limited to the amount you paid us for the service or order
                the claim is about. Nothing in these terms limits any right you have as a consumer under Indian law.
              </p>
            </>
          ),
        },
        {
          title: "Indemnity",
          body: (
            <p>
              You agree to compensate {site.legalName} for any claims, losses or costs that arise from your breach of these
              terms or from false information you give us.
            </p>
          ),
        },
        {
          title: "Changes to these terms",
          body: (
            <p>
              We may update these terms from time to time. The date at the top of this page shows when they last
              changed. The terms in force when you make a payment or place an order apply to it.
            </p>
          ),
        },
        {
          title: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India. Any dispute will be handled by the courts in Thrissur,
              Kerala.
            </p>
          ),
        },
        {
          title: "Questions and complaints",
          body: (
            <>
              <p>
                For questions about these terms, a payment or an order, or to make a complaint, contact us. We
                acknowledge complaints within 48 hours and aim to resolve them within 30 days.
              </p>
              <LegalContact />
            </>
          ),
        },
      ]}
    />
  );
}
