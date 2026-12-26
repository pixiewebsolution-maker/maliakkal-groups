import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalLink } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, shares and protects your personal information, including payment details handled by Razorpay.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={
        <>
          <p>
            This website, www.maliakkalgroup.com, is run by <strong>{site.legalName}</strong>, trading as {site.name} (“we”,
            “us”, “our”). This policy explains what personal information we collect, why we collect it, who we share it
            with, how we keep it safe, and the choices you have.
          </p>
          <p>
            We follow India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.
            Under the 2023 Act, we are the “data fiduciary” for the information you give us. By using the website, you
            agree to this policy and our <Link href="/terms" className={legalLink}>Terms &amp; Conditions</Link>.
          </p>
        </>
      }
      sections={[
        {
          title: "Information we collect",
          body: (
            <>
              <p>We collect only what we need for the service you ask for:</p>
              <ul>
                <li>
                  <strong className="text-forest">Contact details:</strong> your name, phone number, email address and
                  postal address.
                </li>
                <li>
                  <strong className="text-forest">Tender portal:</strong> your organisation or Farmer Producer Organisation (FPO) details, GST and PAN
                  numbers, qualification and biodata, tender experience, the names and phone numbers of two referees,
                  bank details for returning an EMD, your tender applications, and the documents you upload (such as your
                  photo, certificates, and EMD or bank guarantee proof).
                </li>
                <li>
                  <strong className="text-forest">Advisory Board registration:</strong> your profile, qualification,
                  photo and the documents you upload.
                </li>
                <li>
                  <strong className="text-forest">BPL family registration:</strong> the family&apos;s details and proof
                  of BPL status, such as a ration card, BPL certificate or income certificate.
                </li>
                <li>
                  <strong className="text-forest">Orders and service:</strong> what you ordered, the delivery address and
                  your product details.
                </li>
                <li>
                  <strong className="text-forest">Payments:</strong> the Razorpay payment and order IDs, the amount, the
                  date and whether the payment succeeded. We do not receive or store your card number, CVV, UPI PIN or net
                  banking password.
                </li>
                <li>
                  <strong className="text-forest">Technical information:</strong> like most websites, our server records
                  basic details when you visit, such as your IP address, browser type and the pages you open.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Payments through Razorpay",
          body: (
            <p>
              Online payments are processed by Razorpay Software Private Limited, a payment gateway that follows the
              PCI-DSS card security standard. When you pay, you enter your payment details on Razorpay&apos;s secure
              checkout, not on our website, and Razorpay processes them under its own privacy policy. We share with
              Razorpay only what it needs to process the payment: the amount, and your name, email address and phone
              number.
            </p>
          ),
        },
        {
          title: "How we use your information",
          body: (
            <ul>
              <li>to register you, and to assess your tender applications and registrations</li>
              <li>to take payments, issue receipts, and process refunds</li>
              <li>to deliver orders and provide product service</li>
              <li>to contact you by phone, WhatsApp, email or post about your application, order or payment</li>
              <li>to check BPL documents before the special price is given</li>
              <li>to prevent fraud and keep the website secure</li>
              <li>to meet legal duties, such as tax and accounting records</li>
            </ul>
          ),
        },
        {
          title: "Who we share it with",
          body: (
            <>
              <p>We do not sell or rent your personal information. We share it only:</p>
              <ul>
                <li>with Razorpay, to process payments and refunds</li>
                <li>with delivery partners, such as couriers and India Post, to deliver your order</li>
                <li>with our hosting provider, DigitalOcean, which stores the website&apos;s data for us</li>
                <li>
                  with our project partners, such as Group 4S (Ex-Military Teams), who check BPL registrations, and Pixie Webs LLP, who run the
                  website and tender portal, only as far as their work needs
                </li>
                <li>with government authorities, when the law requires it</li>
              </ul>
              <p>Everyone we share information with must keep it confidential and use it only for the work we give them.</p>
            </>
          ),
        },
        {
          title: "Where it is stored and how we protect it",
          body: (
            <>
              <p>
                Your information is stored in our database and private file storage, hosted by DigitalOcean in India. The
                website uses encrypted connections (HTTPS). Only you and our authorised staff can see your registration
                and documents. Passwords are stored only as secure one-way hashes, so no one, including us, can read them.
              </p>
              <p>
                We take reasonable security measures, but no method of sending or storing data over the internet is
                completely secure. If a breach affects your information, we will tell you and the authorities as the law
                requires.
              </p>
            </>
          ),
        },
        {
          title: "How long we keep it",
          body: (
            <p>
              We keep your information while your account is open, or for as long as we need it for the purpose you gave
              it. After that, we delete it, except records the law requires us to keep, such as payment, tender and tax
              records, which are kept for up to 8 years.
            </p>
          ),
        },
        {
          title: "Cookies",
          body: (
            <p>
              We do not use advertising or tracking cookies. When you log in to the tender portal, we set one cookie that
              keeps you signed in; it is removed when you log out. If you choose a language from the language menu, Google
              Translate sets a cookie to remember your choice. Razorpay&apos;s checkout may set its own cookies while you
              pay.
            </p>
          ),
        },
        {
          title: "Forms that open WhatsApp or email",
          body: (
            <p>
              Our contact form and our WhatsApp buttons do not store your details on this website. They open WhatsApp or
              your email app with your message filled in, and nothing is sent until you press send there.
            </p>
          ),
        },
        {
          title: "Your rights",
          body: (
            <>
              <p>You can ask us at any time to:</p>
              <ul>
                <li>tell you what personal information we hold about you</li>
                <li>correct information that is wrong or incomplete</li>
                <li>delete your information, unless the law requires us to keep it</li>
                <li>withdraw your consent to how we use it</li>
                <li>name someone to use these rights for you if you die or cannot act yourself</li>
              </ul>
              <p>
                We may ask you to confirm your identity first. If you are not happy with how we handle your request, you
                can complain to the Data Protection Board of India. If you live in the European Union, you also have the
                rights given by the General Data Protection Regulation (GDPR).
              </p>
            </>
          ),
        },
        {
          title: "Children",
          body: (
            <p>
              Our services are for people aged 18 and above. A BPL family registration is made by an adult member of the
              family. We do not knowingly collect information from children without the consent of a parent or guardian.
            </p>
          ),
        },
        {
          title: "Links to other websites",
          body: (
            <p>
              This website links to sites we do not run, such as WhatsApp, Google Maps and Razorpay. Their own privacy
              policies apply when you use them.
            </p>
          ),
        },
        {
          title: "Changes to this policy",
          body: (
            <p>
              We may update this policy from time to time. The date at the top of this page shows when it last changed.
            </p>
          ),
        },
        {
          title: "Grievances and contact",
          body: (
            <>
              <p>
                For privacy questions, requests about your information, or complaints, contact us. We acknowledge every
                request within 48 hours and resolve it within 30 days.
              </p>
              <LegalContact />
            </>
          ),
        },
      ]}
    />
  );
}
