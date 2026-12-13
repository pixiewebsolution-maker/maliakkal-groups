import Link from "next/link";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { PhoneBig } from "./PhoneBig";
import { ManagementDivisions } from "./ManagementDivisions";
import {
  consultancy,
  footerExtra,
  legalNav,
  moreNav,
  nav,
  site,
} from "@/lib/site";

export function Footer() {
  return (
    <>
      <ManagementDivisions />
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
              {nav
                .filter((l) => l.href !== "/donate")
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-lime">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-xl text-paper">More</h2>
            <ul className="mt-4 space-y-2">
              {moreNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-paper/10 pt-5">
              <h3 className="font-semibold text-paper">
                Contact for consultancy &amp; administration
              </h3>
              <address className="mt-2 not-italic">
                <span className="block text-paper">{consultancy.name}</span>
                <span className="block">{consultancy.address}</span>
                <span className="mt-1.5 block">
                  Landline:{" "}
                  <a
                    href={consultancy.landlineHref}
                    className="text-lg font-semibold whitespace-nowrap text-paper hover:text-lime"
                  >
                    {consultancy.landline}
                  </a>
                </span>
              </address>
            </div>
          </div>

          <div>
            <h2 className="display text-xl text-paper">Explore</h2>
            <ul className="mt-4 space-y-2">
              {footerExtra.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-xl text-paper">Visit or call</h2>
            <p className="mt-4 font-semibold text-lime">{site.address.label}</p>
            <address className="mt-1 not-italic">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <PhoneBig light size="md" className="mt-5" />
            <ul className="mt-4 space-y-1.5">
              <li>
                Landphone:{" "}
                <a
                  href={site.landlineHref}
                  className="text-lg font-semibold whitespace-nowrap text-paper hover:text-lime"
                >
                  {site.landline}
                </a>
              </li>
              <li>
                Mobile:{" "}
                <a
                  href={site.mobileHref}
                  className="text-lg font-semibold whitespace-nowrap text-paper hover:text-lime"
                >
                  {site.mobile}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper break-all hover:text-lime"
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <ButtonLink
              href={site.whatsappHref}
              variant="light"
              className="mt-6"
            >
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-paper/10">
          <div className="container-x flex flex-col gap-2 py-6 text-sm text-paper/55 md:flex-row md:items-center md:justify-between">
            <p>© {site.founded} {site.legalName} ({site.name}). All rights reserved.</p>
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
        </div>
      </footer>
    </>
  );
}
