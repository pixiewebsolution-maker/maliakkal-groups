import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp, email or visit Maliakkal Groups at C.P Tower, Mala, Thrissur, Kerala.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: site.whatsapp, href: site.whatsappHref },
    { icon: Phone, label: "Customer care, 24×7", value: site.customerCare, href: site.customerCareHref },
    { icon: Phone, label: "Office landline", value: site.landline, href: site.landlineHref },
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
                  <h2 className="font-semibold text-forest">Visit us</h2>
                  <address className="mt-1 text-stone not-italic">
                    {site.address.line1}, {site.address.line2}
                    <br />
                    {site.address.line3}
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
        <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Reach a department</h2>
        <p data-reveal className="mt-4 max-w-[60ch] text-stone">
          For anything else, use the main number and email above.
        </p>
        <ul data-reveal-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.departments.map((d) => (
            <li key={d.name} className="shadow-card rounded-[1.5rem] bg-paper-2 p-6">
              <h3 className="text-lg font-semibold text-forest">{d.name}</h3>
              <ul className="mt-3 space-y-1.5 text-stone">
                {"whatsapp" in d && d.whatsapp ? (
                  <li>
                    WhatsApp{" "}
                    <a href={d.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 whitespace-nowrap">
                      {d.whatsapp}
                    </a>
                  </li>
                ) : null}
                {"phone" in d && d.phone ? (
                  <li>
                    Phone{" "}
                    <a href={d.phoneHref} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 whitespace-nowrap">
                      {d.phone}
                    </a>
                  </li>
                ) : null}
                <li>
                  <a href={`mailto:${d.email}`} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 break-all">
                    {d.email}
                  </a>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="shadow-card overflow-hidden rounded-[2rem] border border-line">
          <iframe
            title="Map showing the Maliakkal Groups office in Mala, Thrissur"
            src="https://www.google.com/maps?q=C.P%20Tower%2C%20Mala%2C%20Thrissur%2C%20Kerala%20680732&output=embed"
            className="h-[22rem] w-full md:h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
