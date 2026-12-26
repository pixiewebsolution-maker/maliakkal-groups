import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { MalaJohnsonLogo } from "@/components/MalaJohnsonLogo";
import { divisions, photo, productLines, sectors, site, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Who Maliakkal Groups is, what we stand for, and the people who lead our work from Mala, Thrissur.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Integrity", d: "Every rupee and every product is accounted for. A small share of what we charge covers running costs, and the rest serves people in need." },
  { t: "Compassion", d: "Our services go first to the people who need them most and can least afford them." },
  { t: "Innovation", d: "From drinking water made from the air to battery generators that replace diesel, we look for simpler, cleaner ways to meet basic needs." },
  { t: "Sustainability", d: "Organic farming, renewable energy and water drawn from the air, so the good we do today lasts." },
];

const aims = [
  { t: "Energy", d: "Provide solar and wind power to people everywhere, at the levels they need." },
  { t: "Water", d: "Make safe drinking water from the air with atmospheric water generators, where wells and pipelines fall short." },
  { t: "Food", d: "Make wholesome ready-to-eat and ready-to-cook food that families can afford." },
  { t: "Agriculture: Farmer Producer Organisation (FPO)", d: "Organic crop cultivation, traditional farming practices and fair markets for farmers." },
  { t: "Charity", d: "Use the income from every initiative primarily for the benefit of the poor." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A group built to serve"
        intro={`First registered on Airport Road, Ernakulam, we are a non-profit, charitable organisation working to bring the best possible things to people in need at affordable costs. Five divisions share that work from Mala, Thrissur.`}
        image="/images/site/janamithra-logo.png"
        alt="The Janamithra logo: Boss of India, with doctor, engineer, lawyer, farmer, soldier, housewife, teacher, scientist and artist around it, and Janamithra written in English, Malayalam and Hindi"
        contain
      >
        <ButtonLink href="/divisions">See our divisions</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
      </PageHero>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Mission &amp; vision</h2>
            <p data-reveal className="mt-8 font-script text-2xl text-saffron">
              Peace, security, health and economic wellbeing for people in India and across the world.
            </p>
          </div>
          <div className="space-y-5 text-lg">
            <p>
              Our mission is to improve the quality of life of underserved communities through lasting development
              programmes in drinking water, food security, poultry and meat production, and renewable energy.
            </p>
            <p className="text-stone">
              We make safe drinking water from the air and improve water supply, supply food and everyday goods to
              families who need them, support sustainable poultry farming, and promote solar power and battery
              generators that replace diesel.
            </p>
            <p className="text-stone">
              Our vision is to be a leading force in social development, empowering communities and building a more
              sustainable and equitable future, in the spirit of Make in India and organic living. We work through
              donations and grants.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Our values</h2>
        <dl data-reveal-stagger className="mt-12 grid gap-x-10 gap-y-10 border-t border-forest/20 pt-10 md:grid-cols-2">
          {values.map((v) => (
            <div key={v.t}>
              <dt className="display text-3xl text-leaf">{v.t}</dt>
              <dd className="mt-3 max-w-[46ch] text-stone">{v.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-water">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">What we aim for</h2>
            <p data-reveal className="mt-6 max-w-[42ch] text-stone">
              A small share is collected with the goods and services we provide to cover administration and running
              costs. The rest goes to the work below.
            </p>
          </div>
          <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            {aims.map((a) => (
              <li key={a.t} className="shadow-card rounded-[1.5rem] bg-paper-2 p-6">
                <h3 className="display text-2xl text-forest">{a.t}</h3>
                <p className="mt-2 text-stone">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Our product lines</h2>
        <p data-reveal className="mt-6 max-w-[58ch] text-lg text-stone">
          Our products, services and projects carry the iBOI™ name, from drinking water and clean power to fresh meat.
        </p>
        <ul data-reveal-stagger className="mt-10 grid gap-x-10 border-t border-forest/20 sm:grid-cols-2">
          {productLines.map((p) => (
            <li key={p.name} className="border-b border-forest/20 py-5">
              <h3 className="text-xl font-semibold text-forest">
                <a
                  href={p.href}
                  className="hover:text-leaf"
                  {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {p.name}
                </a>
              </h3>
              <p className="mt-1 text-stone">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Leadership" className="container-x flex justify-center pb-16 md:pb-20">
        <MalaJohnsonLogo />
      </section>

      <section className="bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Five divisions</h2>
              <ul data-reveal-stagger className="mt-8 divide-y divide-line border-y border-line">
                {divisions.map((d) => (
                  <li key={d.slug} className="flex items-center justify-between gap-4 py-4">
                    <a href={`/divisions#${d.slug}`} className="text-lg font-semibold text-forest hover:text-leaf">
                      {d.name}
                      {d.note ? <span className="block text-base font-medium text-stone">{d.note}</span> : null}
                      {d.org ? <span className="block text-base font-medium text-stone">DG, {d.org}</span> : null}
                    </a>
                    {d.badge ? <span className="display rounded-full bg-leaf px-3 py-0.5 text-lg text-white">{d.badge}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Five ventures</h2>
              <ul data-reveal-stagger className="mt-8 divide-y divide-line border-y border-line">
                {sectors.map((s) => (
                  <li key={s.name} className="py-4">
                    <a href={s.href} className="text-lg font-semibold text-forest hover:text-leaf">
                      {s.name}: {s.web}
                    </a>
                    <span className="block text-sm font-semibold text-leaf">{s.kind}</span>
                    <span className="block text-stone">{s.text}</span>
                  </li>
                ))}
                <li className="py-4">
                  <a href="/divisions#indian-post-office" className="text-lg font-semibold text-forest hover:text-leaf">
                    Indian Post Office Franchise
                  </a>
                  <span className="block text-sm font-semibold text-leaf">Coming soon</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={img(photo("1593693397690-362cb9666fc2"))} alt="A houseboat on the calm Kerala backwaters" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">From Kerala, for all of India</h2>
            <p data-reveal className="mt-6 max-w-[54ch] text-lg text-stone">
              {site.name} is run by {site.legalName}. Our registered office is at {site.address.lines.join(", ")}. Our
              outlets and vendors work across the country.
              Call, WhatsApp or email us and we will reply.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
