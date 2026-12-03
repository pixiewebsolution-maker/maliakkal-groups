import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using the Maliakkal Groups website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="December 2026"
      intro={
        <p>
          In these terms, “we”, “us” and “our” mean {site.name}, and “you” means anyone who visits or uses this
          website. By using the website you agree to these terms. If you do not agree, please do not use the site.
        </p>
      }
      sections={[
        {
          title: "Use of content",
          body: (
            <>
              <p>
                All logos, brands, marks, names, headings, labels and other content on this website are owned by{" "}
                {site.name} or used under licence, unless stated otherwise.
              </p>
              <p>
                You may not sell, change, copy, display, distribute or otherwise use this content for any public or
                commercial purpose without our written permission.
              </p>
            </>
          ),
        },
        {
          title: "Security rules",
          body: (
            <>
              <p>You must not break or try to break the security of the website, including by:</p>
              <ul>
                <li>accessing data or accounts you are not authorised to use</li>
                <li>probing, scanning or testing the website or its network for weaknesses</li>
                <li>interfering with the service for other users</li>
                <li>sending unsolicited email</li>
              </ul>
              <p>Breaking these rules may lead to legal action.</p>
            </>
          ),
        },
        {
          title: "General rules",
          body: (
            <p>
              You must not use the website to send, share or store anything that is illegal, infringes intellectual
              property, or is defamatory or abusive.
            </p>
          ),
        },
        {
          title: "Registrations, fees and documents",
          body: (
            <p>
              Registration fees are not refundable unless the website says otherwise. Agreements and forms we send you
              must not be altered: fill in only the details asked for.
            </p>
          ),
        },
        {
          title: "Indemnity",
          body: (
            <p>
              You agree to indemnify {site.name}, its officers, directors, employees and agents against any claims or
              losses that arise from your use of the website or your breach of these terms.
            </p>
          ),
        },
        {
          title: "Liability",
          body: (
            <>
              <p>
                We and our affiliates are not liable for any direct, indirect, incidental, consequential or exemplary
                damages that arise from using, or being unable to use, the website or its content.
              </p>
              <p>Our total liability to you will not be more than the amount you paid us.</p>
            </>
          ),
        },
        {
          title: "Contact us",
          body: (
            <p>
              Questions about these terms? Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
