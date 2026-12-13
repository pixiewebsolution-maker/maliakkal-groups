import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp, email or visit Maliakkal International Group Pvt. Ltd. (Maliakkal Groups) at its registered office: Maliakkal Building, Kuruvilassery, Mala, Thrissur, Kerala.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Call, 24×7", value: site.phone, href: site.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: site.whatsapp, href: site.whatsappHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <section className="container-x pt-10 pb-12 md:pt-16">
        <h1 className="rise display max-w-[12ch] text-[clamp(3rem,8vw,6.5rem)] text-forest">Get in touch</h1>
        <p data-reveal className="mt-6 max-w-[56ch] text-lg text-stone">
          Send us your name and message and someone from our team will contact you. For anything urgent, call or
          WhatsApp us.
        </p>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactForm />

          <aside data-reveal className="space-y-6">
            <div className="shadow-card rounded-[2rem] bg-forest p-7 text-paper md:p-9">
              <h2 data-reveal className="display text-3xl">Our information</h2>
              <p className="mt-3 text-paper/85">
                <strong className="text-paper">{site.legalName}</strong>
                <span className="block text-paper/70">Trading as {site.name}</span>
              </p>
              <ul data-reveal-stagger className="mt-6 space-y-5">
                {rows.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-lime" aria-hidden />
                    <span>
                      <span className="block text-sm text-paper/65">{label}</span>
                      <a
                        href={href}
                        className="font-semibold break-all hover:text-lime"
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shadow-card rounded-[2rem] bg-paper-2 p-7 md:p-9">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                <div>
                  <h2 className="font-semibold text-forest">{site.address.label}</h2>
                  <address className="mt-1 text-stone not-italic">
                    {site.address.lines.map((l, i) => (
                      <span key={l} className="block">
                        {l}
                        {i < site.address.lines.length - 1 ? "," : ""}
                      </span>
                    ))}
                  </address>
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="mt-6 flex gap-4 border-t border-line pt-6">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                <div>
                  <h2 className="font-semibold text-forest">Office hours</h2>
                  <dl data-reveal-stagger className="mt-1 text-stone">
                    {site.hours.map((h) => (
                      <div key={h.days} className="flex flex-wrap gap-x-3">
                        <dt>{h.days}</dt>
                        <dd className="font-medium text-forest">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="shadow-card overflow-hidden rounded-[2rem] border border-line">
          <iframe
            title="Map showing the Maliakkal Groups office in Mala, Thrissur"
            src="https://www.google.com/maps?q=Maliakkal%20Building%2C%20Kuruvilassery%2C%20Mala%2C%20Thrissur%2C%20Kerala%20680732&output=embed"
            className="h-[22rem] w-full md:h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
