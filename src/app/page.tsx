import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Marquee } from "@/components/Marquee";
import { KisanKiJawan } from "@/components/KisanKiJawan";
import { TenderTracks } from "@/components/TenderTracks";
import { PackGallery } from "@/components/PackGallery";
import { ProjectTeam } from "@/components/ProjectTeam";
import { FarmCarousel } from "@/components/FarmCarousel";
import { divisions, foodItems, foodRange, homeFaqs, photo, registrations, shares, site, waLink, img } from "@/lib/site";

const tenderRegistration = {
  name: "Tender registration",
  fee: "₹2,024 + GST",
  note: "For each tender you apply for, paid online (₹2,388.32 with 18% GST)",
  text: "For FPO (Farmer Producer Organisations) who supply Food (Ready to Eat & Drink) products or raw material for Foods (Ready to Cook), and for vendors who supply electricity, water, land, vehicles, machinery and other needs.",
  href: "/registration-portal",
};

/** The two packages you can buy, with what's in each and how the price adds up. */
const f = foodRange;
const buyPackages = [
  {
    name: "Food",
    kind: "(Ready to Eat & Drink)",
    /** Shown right after the bracket, so no one wonders what the drinks are. */
    note: "Tea & Black Coffee to drink",
    set: f.set,
    itemPrice: f.itemPrice,
    price: f.price,
    bplPrice: f.bplPrice,
    groups: [
      { title: "To eat", items: f.readyToEat.filter((i) => i.kind === "eat") },
      { title: "To drink", items: f.readyToEat.filter((i) => i.kind === "drink") },
    ],
    sum: [
      [`${f.readyToEat.length} packs × ₹${f.itemPrice}`, `₹${f.readyToEat.length * f.itemPrice}`],
      ["Bucket and packaging", `₹${f.bucketPrice}`],
    ] as [string, string][],
  },
  {
    name: "Foods",
    kind: "(Ready to Cook)",
    note: "Raw materials for Foods",
    set: f.foods.set,
    itemPrice: f.foods.itemPrice,
    price: f.foods.price,
    bplPrice: f.foods.bplPrice,
    groups: [{ title: `Raw material for Foods, ${f.foods.weight} each`, items: f.readyToCook }],
    sum: [
      [`${f.readyToCook.length} packs × ₹${f.foods.itemPrice}`, `₹${f.readyToCook.length * f.foods.itemPrice}`],
      ["Bucket and packaging", `₹${f.foods.bucketPrice}`],
    ] as [string, string][],
  },
];

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** What you get in each package, as three columns under the hero's buttons. */
const inThePackage: [string, string[]][] = [
  ["To eat", foodItems.eat.map(capital)],
  ["To drink", foodItems.drink.map(capital)],
  ["To cook", foodItems.cook.map(capital)],
];

export default function Home() {
  return (
    <>
      {/* Hero: the heading and what we do side by side from the same top line, then the two actions underneath both. */}
      <section className="container-x grid gap-8 pt-10 pb-14 md:pt-14 md:pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-x-16 lg:gap-y-10 lg:pt-16 lg:pb-24">
        {/* One line per project, so the brackets always stay with their word. */}
        <h1 className="rise display text-[clamp(2.7rem,5vw,4.8rem)] text-forest">
          <span className="block">
            Food <span className="text-[0.48em] whitespace-nowrap text-leaf">(Ready to Eat &amp; Drink)</span>
            <span className="mt-1 mb-2 block text-[0.36em] leading-tight text-leaf">– Drink: Tea &amp; Black Coffee</span>
          </span>
          <span className="block">
            Foods <span className="text-[0.48em] whitespace-nowrap text-leaf">(Ready to Cook)</span>,
            <span className="mt-1 mb-2 block text-[0.36em] leading-tight text-leaf">– Raw Materials for Foods</span>
          </span>
          <span className="block">Power &amp; Water</span>
          <span className="block">for public</span>
        </h1>
        <p className="rise-1 max-w-[46ch] text-xl text-ink lg:pt-2">
          <span className="block">Food is ready to eat and drink.</span>
          Foods is ready to cook. We also make clean alkaline drinking water from the air, purified by oxidation
          cleaning, and power. Our aim is one complete meal for everyone, especially poor families, who get the full
          Food (Ready to Eat &amp; Drink) package for just ₹24.
        </p>
        <div className="rise-2 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/divisions">See what we do</ButtonLink>
            <ButtonLink href="#buy" variant="donate">
              Purchase &amp; Donate Food (Ready to Eat &amp; Drink) &amp; Foods (Ready to Cook)
            </ButtonLink>
          </div>
          <p className="rise-2 mt-3 max-w-[50ch] text-stone">
            Buy Food (Ready to Eat &amp; Drink) packages and give them to families in need yourself.
          </p>
          {/* What's in each package: three columns, one item per row. */}
          <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-8">
            {inThePackage.map(([k, items]) => (
              <div key={k}>
                <dt className="display text-2xl text-forest">{k}</dt>
                <dd>
                  <ul className="mt-2 space-y-1.5 text-stone">
                    {items.map((i) => (
                      <li key={i} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                        {i}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <KisanKiJawan compact />

      {/* FPO (Farmer Producer Organisations) */}
      <section className="container-x pt-16 md:pt-20">
        <div className="shadow-card grid overflow-hidden rounded-[2rem] bg-forest text-paper lg:grid-cols-[1.1fr_1fr]">
          <div className="p-8 md:p-14">
            <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4rem)]">
              <span className="block text-[0.42em] leading-none text-lime">Only</span>
              Farmer Producer Organisations <span className="text-[0.55em] whitespace-nowrap text-lime">(FPO)</span>
            </h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-paper/85">
              We work only with FPO (Farmer Producer Organisations). They are at the heart of our work: we procure
              products directly from farmers&apos; organisations for our Food (Ready to Eat &amp; Drink) &amp; Foods (Ready to Cook) initiatives.
            </p>
            <p data-reveal className="mt-4 max-w-[52ch] text-paper/80">
              We will provide the verified production cost plus a 50% profit margin to the producer, ensuring fair
              compensation for farmers. All production costs must be disclosed transparently and supported by the
              necessary documentation.
            </p>
            <p data-reveal className="mt-4 max-w-[52ch] text-paper/80">Payments will be processed securely through banks.</p>
            <ul data-reveal-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "We will provide production cost + 50% profit margin.",
                "Transparent disclosure of production costs.",
                "Raw materials for Food (Ready to Eat & Drink) & Foods (Ready to Cook).",
                "Secure payments through banks.",
                "New FPO (Farmer Producer Organisations) are welcome worldwide.",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/register" variant="light">Register your FPO</ButtonLink>
              <ButtonLink href="/fpos" variant="outline-light">Why FPO (Farmer Producer Organisations) work with us</ButtonLink>
            </div>
          </div>
          {/* A landscape frame, so the FPO photos are shown whole instead of cropped and stretched to the text's height. */}
          <div className="px-6 pb-8 md:px-14 md:pb-14 lg:pt-14 lg:pr-14 lg:pl-0">
            <div data-reveal="zoom" className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem]">
              <FarmCarousel sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <TenderTracks only={["fpo", "foods"]} />

      <Marquee
        label="Our divisions"
        items={["Food (Ready to Eat & Drink) & Foods (Ready to Cook)", "One Nation One Price", "Mala Johnson, DG, Maliakkal Foundation", "Maliakkal International Group"]}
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
              We make natural, organic food with no harmful chemicals. With{" "}
              <strong className="text-forest">One Nation, One Price</strong>, good food costs the same for everyone, in
              India and abroad.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              We help poor families, including BPL families, with food that builds immunity and good health. Once their
              documents are checked, this help continues for life.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              Charity is at the heart of our work. We want everyone to have healthy food they can afford. You can also
              join us by buying shares.
            </p>
            <p data-reveal className="mt-4 max-w-[60ch] text-stone">
              Can&apos;t register online? A participating local church will help you. Our work is managed by the Group 4S
              team, for a fair and hunger-free society.
            </p>
            <p data-reveal className="display mt-6 text-[clamp(1.6rem,2.6vw,2.1rem)] text-leaf">One Nation. One Price.</p>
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

      {/* Buy Food & Foods: one bucket, one meal. For everyday buyers, kept apart from the FPO tenders. */}
      <section id="buy" aria-labelledby="buy-heading" className="scroll-mt-28 container-x py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <h2 id="buy-heading" data-reveal className="display max-w-[14ch] text-[clamp(2.8rem,6vw,5rem)] text-forest">Healthy Food for All</h2>
            <p className="display mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] text-leaf">One bucket, one meal</p>
          </div>
          <div className="max-w-[52ch] text-lg text-stone lg:pt-2">
            <p className="text-xl text-forest">
              Buy a package for your family, or buy it and donate it to a family in need. Each package comes in its own
              bucket, and you can see everything in it below.
            </p>
            <p className="mt-3">
              Every pack is sealed with <strong className="text-forest">retort technology</strong>, then heated inside the
              seal to kill germs, so the food stays safe without preservatives or a fridge. Made with more than 22 herbs
              that build immunity, fully organic and chemical-free.
            </p>
            <p className="mt-3 font-semibold text-forest">{foodRange.shelfLife.text}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6">
          {buyPackages.map((p) => (
            <article key={p.name} data-reveal className="shadow-card grid overflow-hidden rounded-[2rem] bg-paper-2 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="bg-[#eceef0] p-5 md:p-7">
                <PackGallery packs={[{ name: p.set.alt.split(":")[0], image: p.set.image, alt: p.set.alt }]} itemClass="mx-auto w-full max-w-md" sizes="(min-width: 768px) 36vw, 92vw" />
                <p className="mt-3 text-center text-sm text-stone">Tap the picture to see it full size.</p>
              </div>
              <div className="flex flex-col p-7 md:p-10">
                <h3 className="display text-5xl text-forest">{p.name}</h3>
                <p className="mt-1 text-lg font-semibold text-leaf">
                  {p.kind} <span className="whitespace-nowrap text-forest">– {p.note}</span>
                </p>
                <p className="mt-3 text-stone">
                  Buy the full package, or any single item for <strong className="text-forest">₹{p.itemPrice}</strong>.
                </p>
                <div className={`mt-6 grid gap-6 ${p.groups.length > 1 ? "xl:grid-cols-2" : ""}`}>
                  {p.groups.map((g) => (
                    <div key={g.title}>
                      <h4 className="font-semibold text-forest">{g.title}</h4>
                      <ul className="mt-3 space-y-3">
                        {g.items.map((i) => (
                          <li key={i.name} className="flex gap-3">
                            <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                            <span>
                              <span className="block font-semibold text-forest">{i.name}</span>
                              <span className="text-stone">{i.text}</span>
                              <a
                                href={waLink(`Hello, I would like to buy one ${i.name} (${p.name} ${p.kind}) for ₹${p.itemPrice}.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1.5 inline-block font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf"
                              >
                                Buy this item, ₹{p.itemPrice}
                              </a>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-8 grid gap-5 rounded-[1.5rem] bg-forest p-6 text-paper sm:grid-cols-[1fr_auto] sm:items-end">
                  <dl className="space-y-1.5 text-paper/85">
                    {p.sum.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6">
                        <dt>{k}</dt>
                        <dd className="font-semibold text-paper">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="sm:text-right">
                    <span className="display block text-6xl leading-none text-lime">₹{p.price}</span>
                    <span className="text-sm text-paper/75">the full package</span>
                    <span className="mt-2 block text-paper/85">Single item: <strong className="text-paper">₹{p.itemPrice}</strong></span>
                  </p>
                </div>
                <p className="mt-4 text-stone">
                  Registered BPL families pay <strong className="text-forest">₹{p.bplPrice}</strong> for the full package.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={waLink(`Hello, I would like to buy the ${p.name} ${p.kind} package for ₹${p.price}.`)}>Buy the full package, ₹{p.price}</ButtonLink>
                  <ButtonLink href={waLink(`Hello, I would like to buy the ${p.name} ${p.kind} package for ₹${p.price} and donate it to a family in need.`)} variant="donate">Buy &amp; donate</ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-6 flex flex-col gap-5 rounded-[2rem] bg-water p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <p className="max-w-[56ch] text-lg text-forest">
            A BPL family? Register online or through a participating local church under the supervision of our
            authorised Group 4 Security representatives. The buy buttons open WhatsApp with your order, and our team replies.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/registration-portal/bpl-family">Register a BPL family</ButtonLink>
            <ButtonLink href="/projects/food" variant="outline">See every pack</ButtonLink>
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
                <span className={`display text-[clamp(2rem,3.6vw,3rem)] text-forest transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-leaf ${d.org ? "normal-case" : ""}`}>
                  {d.name}
                  {d.badge ? (
                    <span className="ml-3 inline-block -translate-y-[0.12em] rounded-full bg-leaf px-3 py-1.5 align-middle text-xl leading-none whitespace-nowrap text-white">
                      {d.badge}
                    </span>
                  ) : null}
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

      {/* Who runs the projects */}
      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">Who runs the projects</h2>
            <p className="mt-3 max-w-[52ch] text-paper/75">
              Four partners share the work, from the farm to the family. Each has its own role and responsibilities.
            </p>
            <div className="mt-8">
              <ProjectTeam dark />
            </div>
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
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Work with us</h2>
            <p data-reveal className="mt-6 max-w-[46ch] text-lg text-stone">
              Supply us through our tenders, join the Advisory Board, register a family below the poverty line, or
              invest in shares.
            </p>
            <ol data-reveal-stagger className="mt-10 space-y-6">
              {[
                ["Choose how to take part", "Tender registration, the Advisory Board, a BPL family, or share investment."],
                ["Pay the fee", "For tenders: ₹2,024 + 18% GST for each tender you apply for, paid online. Advisory Board: ₹2,024 after we confirm."],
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
            {[tenderRegistration, ...registrations].map((r) => (
              <li key={r.name}>
                <Link href={r.href} className="lift group block rounded-[1.5rem] border border-line bg-paper-2 p-7 hover:border-leaf/50">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="display text-3xl text-forest group-hover:text-leaf">{r.name}</h3>
                    <p className="display text-3xl text-leaf">{r.fee}</p>
                  </div>
                  <p className="mt-3 max-w-[52ch] text-stone">{r.text}</p>
                  <p className="mt-2 text-sm text-stone/80">{r.note}</p>
                  <span className="mt-4 inline-block font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
                    Register
                  </span>
                </Link>
              </li>
            ))}
            <li id="shares" className="scroll-mt-28 rounded-[1.5rem] bg-forest p-7 text-paper">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="display text-3xl text-lime">Share investment</h3>
                <p className="display text-3xl">From 1.24 paise</p>
              </div>
              <p className="mt-3 max-w-[52ch] text-paper/85">
                Take part in our projects by investing in shares. {shares.text}
              </p>
              <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {shares.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-paper/70">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={waLink(shares.interestText)} variant="light">I&apos;m interested in shares</ButtonLink>
                <ButtonLink href="/membership" variant="outline-light">Membership includes share investment</ButtonLink>
              </div>
            </li>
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
                We find poor families and hand them food: Food (Ready to Eat & Drink) and Foods (Ready to Cook). Every donation puts
                more packs in the hands of a family that needs them.
              </p>
              <ButtonLink href="/donate" variant="donate" className="shrink-0 px-8 py-4 text-center text-lg">
                Donate now for Food (Ready to Eat & Drink) & Foods (Ready to Cook) for deserving poor families
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
