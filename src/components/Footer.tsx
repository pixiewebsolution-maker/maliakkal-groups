import Link from "next/link";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { divisions, moreNav, nav, site } from "@/lib/site";

const [services, help] = moreNav;

export function Footer() {
  return (
    <footer className="bg-forest-2 text-paper/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.2fr_0.8fr_1fr_1fr_1.25fr] xl:gap-10">
        <div>
          <Logo tone="light" className="h-14" />
          <p className="mt-5 max-w-[34ch]">
            Five ventures working {site.tagline.toLowerCase()}.
          </p>
          <p className="mt-6 font-script text-2xl text-lime">Praise the Lord</p>
          <a
            href={site.justdial.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm text-paper hover:border-lime"
          >
            <span className="font-semibold text-lime">{site.justdial.rating} ★</span>
            Rated on Justdial
          </a>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Explore</h2>
          <ul className="mt-4 space-y-2">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/donate", label: "Donate" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Divisions</h2>
          <ul className="mt-4 space-y-2">
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link href={`/divisions#${d.slug}`} className="hover:text-lime">
                  {d.name} {d.badge === "24" ? "24" : ""}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Visit or call</h2>
          <address className="mt-4 not-italic">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>
          <ul className="mt-4 space-y-1.5">
            <li>
              Phone and WhatsApp: <a href={site.phoneHref} className="whitespace-nowrap text-paper hover:text-lime">{site.phone}</a>
            </li>
            <li>
              Customer care: <a href={site.customerCareHref} className="whitespace-nowrap text-paper hover:text-lime">{site.customerCare}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-paper break-all hover:text-lime">{site.email}</a>
            </li>
          </ul>
          <ButtonLink href={site.whatsappHref} variant="light" className="mt-6">
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>© {site.founded}–2026 Maliakkal Groups. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {help.links
              .filter((l) => !l.href.includes("#"))
              .map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-lime">
                    {l.label === "Feedback, suggestions and complaints" ? "Feedback" : l.label === "Questions and answers" ? "FAQ" : l.label === "Shipping, cancellation and refunds" ? "Refunds" : l.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="container-x pb-6 text-sm text-paper/55">
          <p>Approved under Sections 12A and 80G of the Income Tax Act, 1961</p>
        </div>
      </div>
    </footer>
  );
}
