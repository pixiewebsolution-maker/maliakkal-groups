import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Maliakkal Groups collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
};

const link = "font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      intro={
        <p>
          {site.name} (“we”, “us”, “our”) runs this website. This policy explains what information we collect when you
          use the website or contact us, how we use it, and how we keep it safe. By using the website you agree to this
          policy, together with our Terms of service.
        </p>
      }
      sections={[
        {
          title: "Definitions",
          body: (
            <ul>
              <li><strong>Service</strong> means this website, operated by {site.name}.</li>
              <li><strong>Personal data</strong> means information about a living person who can be identified from it, alone or with other information we hold.</li>
              <li><strong>Usage data</strong> is collected automatically when you use the Service, such as how long you spend on a page.</li>
              <li><strong>Cookies</strong> are small files stored on your computer or phone.</li>
              <li><strong>Data controller</strong> means the person or organisation that decides why and how personal data is processed. We are the data controller for your data.</li>
              <li><strong>Data processors</strong> (or service providers) are people or companies that process data on our behalf.</li>
              <li><strong>Data subject</strong>, or <strong>you</strong>, means the person the personal data is about.</li>
            </ul>
          ),
        },
        {
          title: "Information we collect",
          body: (
            <>
              <p>When you contact us, register, donate or request a service, you may give us:</p>
              <ul>
                <li>your name, email address and phone number</li>
                <li>your address, city, state and PIN code</li>
                <li>details you include in your message, application or order</li>
              </ul>
              <p>
                If you register on our tender portal, we also keep: your organisation or FPO details, GST and PAN
                numbers, qualification and biodata, tender experience, the names and phone numbers of your two
                referees, bank details for returning an EMD, your tender applications, and the documents you upload
                (such as your photo, certificates and EMD or bank guarantee proof).
              </p>
              <p>
                Like most websites, our hosting provider also records basic technical information when you visit, such
                as your IP address, browser type and the pages you open.
              </p>
            </>
          ),
        },
        {
          title: "Tender portal accounts",
          body: (
            <>
              <p>
                Tender portal accounts and the documents in them are stored in our own database and private file
                storage, hosted by DigitalOcean in India. Only you and our authorised staff can see your registration
                and documents. Passwords are stored only as secure one-way hashes, and we never see them.
              </p>
              <p>
                We use these details to assess your registration and tender applications, to contact you by
                telephone, WhatsApp, email or post, and to process purchase orders and EMD refunds. We may call your
                referees. We keep your records for as long as your account is open and for as long after as the law
                requires for tender and tax records. To close your account or correct your details, call{" "}
                {site.phone}.
              </p>
            </>
          ),
        },
        {
          title: "Messages sent through WhatsApp or email",
          body: (
            <p>
              Apart from the tender portal, our forms, registrations and shop orders do not store your details on this website. They open WhatsApp
              or your email app with your message filled in, and nothing is sent until you press send there. Those
              messages are then handled under the privacy terms of WhatsApp or your email provider, as well as this
              policy.
            </p>
          ),
        },
        {
          title: "Cookies",
          body: (
            <p>
              This website does not use advertising or tracking cookies. When you log in to the tender portal, we
              set one cookie that keeps you signed in; it is removed when you log out. If you choose a language from
              the language menu, Google Translate sets a cookie to remember your choice and translates the page
              through Google&apos;s servers. If we add analytics in future, we will update this page first.
            </p>
          ),
        },
        {
          title: "How we use your information",
          body: (
            <ul>
              <li>to reply to you and provide the service, registration or product you asked for</li>
              <li>to process payments and donations, and issue receipts</li>
              <li>to provide customer support and service visits</li>
              <li>to tell you about changes to our services</li>
              <li>to send news and offers, only if you have not asked us to stop</li>
              <li>to meet our legal obligations and enforce our agreements</li>
            </ul>
          ),
        },
        {
          title: "How long we keep it",
          body: (
            <p>
              We keep personal information only as long as we need it for the purposes above, or as long as the law
              requires, for example for tax and accounting records.
            </p>
          ),
        },
        {
          title: "When we share it",
          body: (
            <>
              <p>We do not sell your information. We may share it:</p>
              <ul>
                <li>with companies in the Maliakkal group that provide the service you asked for</li>
                <li>with service providers who work for us, such as payment and delivery services</li>
                <li>with authorities, when the law requires it or in response to a valid request from a public authority</li>
                <li>as part of a merger, acquisition or sale of assets</li>
                <li>to do what you asked us to do when you gave us the information</li>
                <li>when we believe it is needed to protect the rights, property or safety of {site.name}, our customers or others</li>
                <li>in any other case, with your consent</li>
              </ul>
            </>
          ),
        },
        {
          title: "Payments",
          body: (
            <p>
              Online payments are handled by third-party payment processors that follow the PCI-DSS security
              standard. We do not collect or store your card details; the processor&apos;s own privacy policy covers
              how they use them.
            </p>
          ),
        },
        {
          title: "Keeping it secure",
          body: (
            <p>
              We use commercially reasonable means to protect your information, but no method of sending or storing
              data over the internet is completely secure, so we cannot guarantee absolute security.
            </p>
          ),
        },
        {
          title: "Where it is stored",
          body: (
            <p>
              We process information in India. If you contact us from outside India, your information will be
              transferred to India. We take reasonable steps to keep it secure wherever it is held.
            </p>
          ),
        },
        {
          title: "Your choices",
          body: (
            <>
              <p>You can ask us at any time to:</p>
              <ul>
                <li>tell you what personal information we hold about you, and give you a copy</li>
                <li>correct information that is wrong or incomplete</li>
                <li>delete your information, or limit how we use it</li>
                <li>stop using it for a purpose you object to, including news and offers</li>
                <li>withdraw any consent you have given</li>
              </ul>
              <p>
                We may ask you to confirm your identity first, and some services cannot be provided without certain
                information. You also have the right to complain to a data protection authority.
              </p>
            </>
          ),
        },
        {
          title: "Your rights in the EU and EEA (GDPR)",
          body: (
            <>
              <p>
                If you live in the European Union or European Economic Area, the General Data Protection Regulation
                gives you the right to:
              </p>
              <ul>
                <li>access, update or delete the information we hold about you</li>
                <li>have inaccurate or incomplete information corrected</li>
                <li>object to our processing of your personal data</li>
                <li>ask us to restrict how we process it</li>
                <li>receive a copy in a structured, machine-readable, commonly used format</li>
                <li>withdraw your consent at any time, where we rely on it</li>
              </ul>
              <p>
                To use these rights, email{" "}
                <a href={`mailto:${site.email}`} className={link}>{site.email}</a> or{" "}
                <a href={`mailto:${site.email}`} className={link}>{site.email}</a>. You can also complain to your local
                data protection authority.
              </p>
            </>
          ),
        },
        {
          title: "Your rights in California (CalOPPA)",
          body: (
            <>
              <p>The California Online Privacy Protection Act requires websites to publish a privacy policy. In line with it:</p>
              <ul>
                <li>you can visit our website anonymously</li>
                <li>the link to this policy includes the word “Privacy” and is easy to find from every page</li>
                <li>we will post any changes to this policy on this page</li>
                <li>you can change your personal information by emailing us</li>
              </ul>
              <p>
                We honour Do Not Track signals: when your browser sends one, we do not track you, set tracking cookies or
                show advertising. You can turn Do Not Track on or off in your browser&apos;s settings.
              </p>
            </>
          ),
        },
        {
          title: "Service providers, analytics and advertising",
          body: (
            <>
              <p>
                We may use other companies and people to run parts of the Service for us, help us understand how it is
                used, or automate how we build it. They can see your personal data only to do that work, and must not
                share or use it for anything else.
              </p>
              <p>
                We do not show advertising or use remarketing today. If we start, we may use third-party services that
                show ads on other websites based on your past visits here, using cookies. We will update this policy
                before we do.
              </p>
            </>
          ),
        },
        {
          title: "Links to other websites",
          body: (
            <p>
              The Service links to websites we do not run, such as WhatsApp, Google Maps and iboi24.com. We
              have no control over their content or privacy practices, so please read their privacy policies.
            </p>
          ),
        },
        {
          title: "Children",
          body: (
            <p>
              Our services are not meant for anyone under 18, and we do not knowingly collect their personal
              information. If you think a child has given us personal information, contact us and we will remove it.
            </p>
          ),
        },
        {
          title: "Changes to this policy",
          body: (
            <p>
              We may update this policy from time to time. Changes take effect when they are posted on this page, and
              we will show a notice on the website before any significant change.
            </p>
          ),
        },
        {
          title: "Contact us",
          body: (
            <p>
              Questions about this policy? Email{" "}
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>{" "}
              or call {site.phone}.
            </p>
          ),
        },
      ]}
    />
  );
}
