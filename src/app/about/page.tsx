import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { divisions, photo, productLines, sectors, site, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Who Maliakkal Groups is, what we stand for, and the people who lead our work from Mala, Thrissur.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Integrity", d: "Every rupee and every product is accounted for. A small share of what we charge covers running costs, and the rest serves people in need." },
  { t: "Compassion", d: "Our services go first to the people who need them most and can least afford them." },
  { t: "Innovation", d: "From a filter plant that needs no power to rain-harvested drinking water, we look for simpler, lower-cost ways to meet basic needs." },
  { t: "Sustainability", d: "Organic farming, renewable energy and clean water, so the good we do today lasts." },
];

const aims = [
  { t: "Agriculture", d: "Preserve traditional agricultural practices and focus on organic crop cultivation." },
  { t: "Construction", d: "Build economical buildings with pre-cast methods and low-cost materials." },
  { t: "Energy", d: "Provide renewable energy to people everywhere, at the levels they need." },
  { t: "Tourism", d: "Promote farm tourism, eco-tourism and health tourism to improve local livelihoods." },
  { t: "Charity", d: "Use the income from every initiative primarily for the benefit of the poor." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A group built to serve"
        intro={`Founded in ${site.founded} and first registered on Airport Road, Ernakulam, we are a non-profit, charitable organisation working to bring the best possible things to people in need at affordable costs. Today five ventures share that work from Mala, Thrissur.`}
        image={photo("1559027615-cd4628902d4a")}
        alt="A volunteer in a bright shirt helping at a community event"
      >
        <ButtonLink href="/divisions">See our divisions</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
      </PageHero>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Mission and vision</h2>
            <p data-reveal className="mt-8 font-script text-2xl text-saffron">
              Peace, security, health and economic wellbeing for people in India and across the world.
            </p>
          </div>
          <div className="space-y-5 text-lg">
            <p>
              Our mission is to improve the quality of life of underserved communities through lasting development
              programmes in water, healthcare, food security, poultry and meat production, and renewable energy.
            </p>
            <p className="text-stone">
              We install water purification systems and improve water supply, make essential medicines and medical
              services available and run health camps, supply food and everyday goods to families who need them,
              support sustainable poultry farming, and promote solar and wind power.
            </p>
            <p className="text-stone">
              Our vision is to be a leading force in social development, empowering communities and building a more
              sustainable and equitable future, in the spirit of Make in India and organic living. We work through
              donations, grants and partnerships, and are approved under Sections 12A and 80G of the Income Tax
              Act, 1961.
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
          Our products, services and projects carry the iBOI™ name, from clean water to fresh meat and medicines.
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

      <section className="container-x pb-20 md:pb-28">
        <div className="shadow-card grid items-center gap-12 rounded-[2rem] bg-forest p-8 text-paper md:grid-cols-[auto_1fr] md:p-14 lg:gap-16">
          <div data-reveal="zoom" className="relative mx-auto h-48 w-48 overflow-hidden rounded-full ring-8 ring-lime/20 md:h-60 md:w-60">
            <Image src="/images/mala-johnson-portrait.jpg" alt="Portrait of Mala Johnson" fill sizes="240px" className="object-cover" />
          </div>
          <div>
            <p className="font-script text-3xl text-lime">Praise the Lord</p>
            <h2 data-reveal className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">Mala Johnson</h2>
            <p className="mt-1 text-lg font-semibold text-lime">Director General, Maliakkal Foundation</p>
            <p data-reveal className="mt-5 max-w-[60ch] text-paper/80">
              Mala Johnson leads the Maliakkal Foundation and guides the group&apos;s charitable work. Faith sits at
              the centre of how the group works, and the cross in our mark carries the words on every Maliakkal
              card: Praise the Lord.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Five ventures</h2>
              <ul data-reveal-stagger className="mt-8 divide-y divide-line border-y border-line">
                {divisions.map((d) => (
                  <li key={d.slug} className="flex items-center justify-between gap-4 py-4">
                    <a href={`/divisions#${d.slug}`} className="text-lg font-semibold text-forest hover:text-leaf">{d.name}</a>
                    <span className="display rounded-full bg-leaf px-3 py-0.5 text-lg text-white">{d.badge}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Six sectors</h2>
              <ul data-reveal-stagger className="mt-8 divide-y divide-line border-y border-line">
                {sectors.map((s) => (
                  <li key={s.name} className="py-4">
                    <span className="text-lg font-semibold text-forest">{s.name}</span>
                    <span className="block text-stone">{s.text}</span>
                  </li>
                ))}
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
              Our office is in {site.address.line2}, Kerala, and our partners and outlets work across the country.
              Call, WhatsApp or email us and we will reply.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
