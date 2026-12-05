import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { BrandCard } from "@/components/Logo";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Marquee } from "@/components/Marquee";
import { CountUp } from "@/components/CountUp";
import { KisanKiJawan } from "@/components/KisanKiJawan";
import { TenderTracks } from "@/components/TenderTracks";
import { divisions, eGenerator, foodRange, homeFaqs, photo, projectTeam, registrations, sectors, site, waLink, waterGenerator, img } from "@/lib/site";

const tenderRegistration = {
  name: "Tender registration",
  fee: "Free",
  note: "Then ₹2,024 + 18% GST for each tender you apply for",
  text: "For Farmer Producer Organisations (FPOs), farmers' groups and vendors who supply food items, or electricity and water.",
  href: "/registration-portal",
};

const membership = {
  name: "Membership",
  fee: "₹1,24,000",
  note: "a share. Application forms open soon",
  text: "Individuals aged 24 and above can become members by buying shares, with up to 45% annual profit share, subject to actual profits.",
  href: "/membership",
  cta: "Learn more",
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-10 pt-8 pb-14 md:pt-12 md:pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-10 lg:pb-24">
        <div>
          <h1 className="rise display text-[clamp(2.9rem,5.4vw,5.4rem)] text-balance text-forest">
            Food, Foods, Water and Power for poor families
          </h1>
          <p className="rise-1 mt-6 max-w-[48ch] text-lg text-stone">
            Food is ready to eat and drink. Foods is ready to cook. We also make clean drinking water and power. A poor
            family gets the full Food package for just ₹24. Everyone else pays one fair price.
          </p>
          <div className="rise-2 mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/divisions">See what we do</ButtonLink>
            <ButtonLink href="/donate" variant="donate">Donate</ButtonLink>
          </div>
          <p className="rise-2 mt-3 max-w-[48ch] text-sm text-stone">
            Every donation buys Food or Foods for poor families.
          </p>
          <div className="rise-3 mt-8 grid gap-2 border-t border-line pt-6 text-[0.98rem] sm:grid-cols-2 sm:gap-6">
            <Link href="/registration-portal/bpl-family" className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
              Is your family poor? Register for ₹24 Food
            </Link>
            <p className="text-stone">
              Call or WhatsApp{" "}
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf decoration-2 underline-offset-4">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
        <div className="rise-2 relative mx-auto w-full max-w-[40rem]">
          <div aria-hidden className="absolute inset-x-[8%] top-[12%] bottom-0 -z-10 rounded-[2rem] bg-leaf/15 blur-2xl" />
          <BrandCard priority sizes="(min-width: 1024px) 40rem, 92vw" className="h-auto w-full drop-shadow-[0_24px_40px_rgb(19_58_42/0.22)]" />
        </div>
      </section>

      <KisanKiJawan compact />

      <TenderTracks />

      <Marquee
        label="Our divisions"
        items={["Food and Foods 24", "One Nation One Price 24", "Mala Johnson, DG, Maliakkal Foundation", "Maliakkal International Group"]}
      />

      {/* Who we are */}
      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-auto">
            <Image src={img(photo("1469571486292-0ba58a3f068b"))} alt="Many hands held together, painted red in the shape of a heart" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Who we are</h2>
            <p data-reveal className="mt-6 max-w-[60ch] text-lg">
              We are committed to building a healthier, more equitable world by producing and delivering natural,
              organic food products free from harmful chemicals. Through our <strong className="text-forest">One Nation, One Price</strong>{" "}
              initiative, we aim to make quality food accessible to everyone at a uniform price, both across India
              and internationally.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              Our mission extends beyond food production and distribution. We are dedicated to supporting economically
              disadvantaged families, including those below the poverty line (BPL), by providing essential food
              supplies and nutritious meals. Through our ₹24 initiative, eligible families can receive a meal or
              essential food products for just ₹24. This support is intended to continue throughout their lifetime,
              subject to the submission and verification of the necessary eligibility documents.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              We believe that access to healthy and affordable food should not be limited by financial circumstances
              or technological barriers. Individuals who are unable to register online can access our services
              through participating local churches, ensuring that our initiative reaches those who need it most.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              Our operations are managed and coordinated by the Group 4S team, working towards a sustainable,
              inclusive and hunger-free society.
            </p>
            <p data-reveal className="display mt-6 text-[clamp(1.6rem,2.6vw,2.1rem)] text-leaf">
              One Nation. One Price. Healthy Food for All.
            </p>
            <dl data-reveal-stagger className="mt-10 grid grid-cols-3 gap-x-8 gap-y-6 border-t border-line pt-8">
              {[
                [String(site.founded), "Serving since"],
                ["4", "Ventures"],
                ["24×7", "Customer care"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse justify-end gap-1.5">
                  <dt className="text-sm leading-snug text-stone">{l}</dt>
                  <dd className="display text-4xl text-leaf">{v}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="mt-10">
              <ButtonLink href="/about" variant="outline">Read our story</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Food and Foods */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-reveal className="display max-w-[12ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Food and Foods</h2>
          <p className="max-w-[48ch] text-stone">
            Made with more than 22 herbs that build immunity, and retort packed to keep for years with no
            preservatives. Fully organic and chemical-free.{" "}
            <Link href="/projects/food#retort" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
              How retort packing works
            </Link>
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {[
            { name: "Food", kind: "Ready to eat and drink", href: "/projects/food#ready-to-eat", image: "/images/site/food-products.webp", alt: sectors[0].alt, items: foodRange.readyToEat, note: "Five products at ₹24 each, sold together in a bucket for ₹124. Retort packed to keep for years, at the same price worldwide." },
            { name: "Foods", kind: "Ready to cook", href: "/projects/food#ready-to-cook", image: "/images/site/foods-ready-to-cook-range.webp", alt: sectors[1].alt, items: foodRange.readyToCook, note: "Made by FPOs. Dehydrated, then retort packed. Just add hot water to cook." },
          ].map((r) => (
            <article key={r.name} data-reveal className="shadow-card flex flex-col overflow-hidden rounded-[2rem] bg-paper-2">
              <div className="relative aspect-[3/2]">
                <Image src={r.image} alt={r.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <h3 className="display text-4xl text-forest">{r.name}</h3>
                <p className="mt-1 font-semibold text-leaf">{r.kind}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {r.items.map((i) => (
                    <li key={i.name} className="flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                      <span>
                        <span className="block font-semibold text-forest">{i.name}</span>
                        <span className="text-sm text-stone">{i.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {r.note ? <p className="mt-6 rounded-[1.25rem] bg-lime/25 p-4 text-forest">{r.note}</p> : null}
                <div className="mt-auto pt-7">
                  <Link href={r.href} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
                    More about {r.name}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div data-reveal className="mt-6 grid gap-6 rounded-[2rem] bg-forest p-7 text-paper md:p-9 lg:grid-cols-[auto_auto_1fr] lg:items-center lg:gap-12">
          <p>
            <span className="display block text-5xl text-lime">₹{foodRange.price}</span>
            <span className="text-paper/75">the full package: five products at ₹24 each, plus ₹4 for the bucket</span>
          </p>
          <p>
            <span className="display block text-5xl text-lime">₹{foodRange.bplPrice}</span>
            <span className="text-paper/75">the full package for registered BPL families</span>
          </p>
          <div className="lg:justify-self-end">
            <p className="max-w-[40ch] text-paper/80">Register online or through a participating local church.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ButtonLink href="/projects/food" variant="light">See Food and Foods</ButtonLink>
              <ButtonLink href="/registration-portal/bpl-family" variant="outline-light">Register a BPL family</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Four divisions, one purpose</h2>
          <p className="max-w-[44ch] text-stone">
            Each division answers one everyday need. Together they make food, farming and fair trade work for ordinary
            families.
          </p>
        </div>
        <ul data-reveal-stagger className="mt-12 border-t border-forest/20">
          {divisions.map((d) => (
            <li key={d.slug} className="border-b border-forest/20">
              <Link
                href={`/divisions#${d.slug}`}
                className="group grid items-center gap-5 py-7 md:grid-cols-[1.25fr_1.3fr_auto] md:gap-10"
              >
                <span className="display text-[clamp(2rem,3.6vw,3rem)] text-forest transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-leaf">
                  {d.name}
                  <span className="ml-3 inline-block -translate-y-[0.12em] rounded-full bg-leaf px-3 py-1.5 align-middle text-xl leading-none whitespace-nowrap text-white">
                    {d.badge}
                  </span>
                  {d.org ? <span className="mt-1 block text-[0.6em] text-leaf">{d.org}</span> : null}
                </span>
                <span className="max-w-[46ch] text-stone">{d.summary}</span>
                <span className="relative hidden h-24 w-36 overflow-hidden rounded-2xl md:block">
                  <Image src={img(d.image, 400)} alt="" fill sizes="144px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FPOs */}
      <section className="container-x pb-20 md:pb-28">
        <div className="shadow-card grid overflow-hidden rounded-[2rem] bg-forest text-paper lg:grid-cols-[1.1fr_1fr]">
          <div className="p-8 md:p-14">
            <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.4rem,5vw,4rem)]">Farmer Producer Organisations</h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-paper/80">
              FPOs are at the heart of our work. We buy food straight from farmers&apos; groups for Food and Foods, at the
              production cost plus a 50% profit margin for the producer, so the people who grow our food keep a fair share.
            </p>
            <ul data-reveal-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Production cost + 50% profit margin", "Food items only", "Paid securely through a Letter of Credit (LC)", "New FPOs welcome, GST optional"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/register" variant="light">Register your FPO</ButtonLink>
              <ButtonLink href="/fpos" variant="outline-light">Why FPOs work with us</ButtonLink>
            </div>
          </div>
          <div data-reveal="zoom" className="relative min-h-[18rem] lg:min-h-full">
            <Image src="/images/site/agriculture-tea.jpg" alt="Rows of green crops on a farm" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Fresh and Alkaline Water Project from Air */}
      <section className="bg-water">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="display max-w-[18ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Fresh and Alkaline Water Project from Air</h2>
            <ButtonLink href="/assets/water-project-brochure.pdf" variant="outline" external>Project report</ButtonLink>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <article data-reveal className="shadow-card overflow-hidden rounded-[2rem] bg-paper-2">
              <div data-reveal="zoom" className="relative aspect-[949/594] bg-[#cde6f6]">
                <Image src="/images/site/water-generator.jpg" alt="Three AWG Water machines: 1000, 500 and 100 litres a day" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-10">
                <h3 className="display text-4xl text-forest">Drinking water made from the air</h3>
                <p data-reveal className="mt-4 max-w-[56ch] text-stone">
                  Our AWG Water machines make safe drinking water from the atmosphere, with no well, river or
                  pipeline. Local people we train treat it, make it alkaline and bottle it. Families earn a steady
                  income, and waterborne illness falls.
                </p>
                <ul data-reveal-stagger className="mt-6 grid gap-2 sm:grid-cols-2">
                  {["Steady jobs for many households", "Relief from waterborne disease", "Safe drinking water for all", "Growth for the whole region"].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-8">
                  <ButtonLink href="/projects/water">About the water project</ButtonLink>
                </div>
              </div>
            </article>

            <article data-reveal className="shadow-card flex flex-col overflow-hidden rounded-[2rem] bg-forest text-paper">
              <div className="p-7 md:p-10">
                <h3 className="display text-4xl">AWG Water</h3>
                <p className="mt-1 font-semibold text-lime">water.maliakkalgroup.com</p>
                <p className="mt-4 text-paper/75">
                  Makes safe drinking water from the atmosphere for homes, offices, hospitals and whole communities.
                  It needs no water source at all.
                </p>
                <p className="mt-8 flex items-baseline gap-3">
                  <CountUp to={1000} className="display text-7xl text-lime" />
                  <span className="text-paper/75">litres a day capacity</span>
                </p>
                <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
                  {waterGenerator.features.slice(0, 4).map((f) => (
                    <li key={f} className="rounded-full border border-paper/20 px-3.5 py-1.5 text-sm">{f}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto px-7 pb-7 md:px-10 md:pb-10">
                <ButtonLink href="/projects/water#generator" variant="light">See the models</ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* E-Generator */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card grid overflow-hidden rounded-[2rem] bg-paper-2 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal="zoom" className="relative min-h-[18rem] lg:min-h-full">
            <Image src="/images/site/power-wind-solar.webp" alt="A row of small vertical wind turbines under a frame of solar panels on a rooftop" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="p-7 md:p-12">
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">E‑Generator</h2>
            <p data-reveal className="mt-2 text-xl font-semibold text-leaf">power.maliakkalgroup.com · {eGenerator.range} available</p>
            <p data-reveal className="mt-5 max-w-[52ch] text-stone">
              A silent, battery-powered generator that replaces diesel. It takes over the moment the power goes, makes
              no fumes or noise, and charges from the grid or from solar panels.
            </p>
            <dl data-reveal-stagger className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {eGenerator.facts.slice(0, 2).map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-sm leading-snug text-stone">{l}</dt>
                  <dd className="display text-3xl text-forest">{v}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects/e-generator">About the E-Generator</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Our four main projects</h2>
            <p className="max-w-[50ch] text-paper/75 lg:justify-self-end">
              Food, Foods, Power and Water: four things every family needs every day.
            </p>
          </div>
          <ul data-reveal-stagger className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {sectors.map((s) => (
              <li key={s.name}>
                <Link href={s.href} className="group block">
                  <div data-reveal="zoom" className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem]">
                    <Image src={img(s.image, 800)} alt={s.alt} fill sizes="(min-width: 1280px) 23vw, (min-width: 640px) 45vw, 100vw" className={`transition-transform duration-700 ease-out group-hover:scale-105 ${"fit" in s ? "bg-[#cde6f6] object-contain" : "object-cover"}`} />
                  </div>
                  <h3 className="mt-5 text-lime">
                    <span className="display block text-3xl">{s.name}</span>
                    <span className="block font-semibold break-all text-paper group-hover:underline">{s.web}</span>
                  </h3>
                  <p className="mt-1 text-sm font-semibold tracking-wide text-paper/60">{s.kind}</p>
                  <p className="mt-2 max-w-[38ch] text-paper/75">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-8 border-t border-paper/15 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">Who runs the projects</h2>
              <p className="mt-3 max-w-[40ch] text-paper/75">Four partners share the work, from the farm to the family.</p>
            </div>
            <dl className="divide-y divide-paper/15 border-y border-paper/15">
              {projectTeam.map(([role, org]) => (
                <div key={role} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                  <dt className="text-paper/70">{role}</dt>
                  <dd className="text-lg font-semibold text-lime">{org}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card rounded-[2rem] bg-paper-2 p-8 md:p-14">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Mala Johnson</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">DG, Maliakkal Foundation · Chairman of the Trust</p>
            <p data-reveal className="mt-5 max-w-[60ch] text-stone">
              Mala Johnson, DG of the Maliakkal Foundation, is the Chairman of the Trust. He leads the group&apos;s
              charitable work, directing donations and the group&apos;s resources to families who need safe drinking
              water, fair food prices and care.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about">Meet the group</ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline">Call or WhatsApp {site.phone}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Work with us</h2>
            <p data-reveal className="mt-6 max-w-[46ch] text-lg text-stone">
              Register your FPO or business and supply us through our tenders, join the Advisory Board, or register a
              family below the poverty line.
            </p>
            <ol data-reveal-stagger className="mt-10 space-y-6">
              {[
                ["Choose your registration", "Tender registration, the Advisory Board, or a BPL family."],
                ["Pay the registration fee", "For tenders: ₹2,024 + 18% GST for each tender you apply for, paid online. Advisory Board: ₹2,024 after we confirm. BPL families register free."],
                ["Hear back from our team", "We review every application and call you with next steps."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-2xl text-forest">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-semibold text-forest">{t}</span>
                    <span className="text-stone">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ul data-reveal-stagger className="grid content-start gap-4">
            {[tenderRegistration, ...registrations, membership].map((r) => (
              <li key={r.name}>
                <Link href={r.href} className="lift group block rounded-[1.5rem] border border-line bg-paper-2 p-7 hover:border-leaf/50">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="display text-3xl text-forest group-hover:text-leaf">{r.name}</h3>
                    <p className="display text-3xl text-leaf">{r.fee}</p>
                  </div>
                  <p className="mt-3 max-w-[52ch] text-stone">{r.text}</p>
                  <p className="mt-2 text-sm text-stone/80">{r.note}</p>
                  <span className="mt-4 inline-block font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
                    {"cta" in r ? String(r.cta) : "Register"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Questions people ask</h2>
            <div className="shadow-card mt-10 overflow-hidden rounded-[1.5rem] bg-forest text-paper">
              <div data-reveal="zoom" className="relative aspect-[16/10]">
                <Image src={img(photo("1542601906990-b4d3fb778b09"), 800)} alt="Two cupped hands holding a young green plant" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7">
                <p className="text-lg font-semibold">Need an answer today?</p>
                <p className="mt-1 text-paper/75">Message us on WhatsApp and our team will reply.</p>
                <ButtonLink href={waLink("Hello Maliakkal Groups, I have a question.")} variant="light" className="mt-5">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      {/* Donate */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card relative isolate overflow-hidden rounded-[2rem] bg-forest">
          <Image src={img(photo("1488521787991-ed7bbaae773c"), 1600)} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
          <div className="flex min-h-[32rem] flex-col justify-end p-8 md:p-14">
            <p className="display text-[clamp(4.5rem,15vw,12rem)] leading-[0.82] text-paper">Help others</p>
            <p className="display mt-3 text-[clamp(1.6rem,3.5vw,2.6rem)] text-lime">For poor families</p>
            <div data-reveal className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[52ch] text-lg text-paper/85">
                We find poor families and hand them food: Food, ready to eat, and Foods, ready to cook. Every donation puts
                more packs in the hands of a family that needs them.
              </p>
              <ButtonLink href="/donate" variant="donate" className="shrink-0 px-8 py-4 text-center text-lg">
                Donate now for Food and Foods for deserving poor families
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
