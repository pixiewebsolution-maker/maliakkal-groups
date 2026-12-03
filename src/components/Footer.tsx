import Link from "next/link";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { footerExtra, legalNav, moreNav, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-forest-2 text-paper/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.2fr_0.8fr_1fr_1fr_1.25fr] xl:gap-10">
        <div>
          <Logo className="h-auto w-full max-w-[17rem]" sizes="272px" />
          <p className="mt-5 max-w-[34ch]">
            Four divisions working {site.tagline.toLowerCase()}.
          </p>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Menu</h2>
          <ul className="mt-4 space-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">More</h2>
          <ul className="mt-4 space-y-2">
            {moreNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Explore</h2>
          <ul className="mt-4 space-y-2">
            {footerExtra.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="display text-xl text-paper">Visit or call</h2>
          <address className="mt-4 not-italic">
            {site.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <ul className="mt-4 space-y-1.5">
            <li>
              Phone and WhatsApp: <a href={site.phoneHref} className="whitespace-nowrap text-paper hover:text-lime">{site.phone}</a>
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
          <p>© {site.founded} Maliakkal Groups. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">
                  {l.label}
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
