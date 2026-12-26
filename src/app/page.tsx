import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { ButtonLabel, ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { KisanKiJawan } from "@/components/KisanKiJawan";
import { TenderTracks } from "@/components/TenderTracks";
import { PackGallery } from "@/components/PackGallery";
import { ProjectTeam } from "@/components/ProjectTeam";
import { FarmPhotos } from "@/components/FarmPhotos";
import { greenFpo } from "@/components/Fpo";
import { MalaJohnsonLogo } from "@/components/MalaJohnsonLogo";
import { advisoryTermsPdf, divisions, foodRange, homeFaqs, registrations, waLink, img } from "@/lib/site";
import { ADVISORY_FEE_NOTE, advisorDivisions } from "@/lib/portal";

/** The two packages you can buy, with what's in each and how the price adds up. */
const f = foodRange;
const buyPackages = [
  {
    name: "Food",
    kind: "(Ready to Eat & Drink)",
    /** Shown right after the bracket, so no one wonders what the drinks are. */
    note: "Immunity Tea & Immunity Black Coffee",
    life: "Long Shelf Life",
    plain: "Open the pack and eat or drink. No cooking needed.",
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
      ["Packing materials", `₹${f.bucketPrice}`],
    ] as [string, string][],
  },
  {
    name: "Foods",
    kind: "(Ready to Cook)",
    note: "Raw Material of Natural Food",
    life: null,
    plain: "Cook it at home: millets, pulses, rice, vegetables and fruits.",
    set: f.foods.set,
    itemPrice: f.foods.itemPrice,
    price: f.foods.price,
    bplPrice: f.foods.bplPrice,
    groups: [{ title: `Raw material for Foods, ${f.foods.weight} each`, items: f.readyToCook }],
    sum: [
      [`${f.readyToCook.length} packs × ₹${f.foods.itemPrice}`, `₹${f.readyToCook.length * f.foods.itemPrice}`],
      ["Packing materials", `₹${f.foods.bucketPrice}`],
    ] as [string, string][],
  },
];

const tea = foodRange.teaIngredients;

/**
 * What you get in each package, as three columns under the hero's buttons: each item, with what's in it in brackets.
 * The Ready to Cook brackets use only the words printed on each pack.
 */
const inThePackage: [string, [string, string][]][] = [
  [
    "Ready to Eat",
    [
      ["Noodles", "traditional rice and green jackfruit powder"],
      ["Vegetable pickle", "24 dehydrated vegetables"],
      ["Dehydrated mixed fruits", "24 varieties of fruits, including jackfruit"],
    ],
  ],
  [
    "Ready to Drink",
    [
      ["Herbal immunity tea", `${tea.length} herbs and spices: ${tea.map(([n]) => n).join(", ")}`],
      ["Herbal black coffee", "made from dried jackfruit seeds, with 23 herbs, including mint leaf and stevia"],
    ],
  ],
  [
    "Ready to Cook",
    [
      ["Mixed millets and pulses", "a blend of multiple millet varieties"],
      ["Mixed rice", "black rice, Rakthashali and other rice varieties"],
      ["Dehydrated vegetables", "a mixed vegetable blend"],
      ["Dehydrated fruits", "assorted fruits"],
    ],
  ],
];

/** The four projects in the hero heading, each with the words beside it. */
const heroLines: [string, string][] = [
  ["Food", "Ready to Eat & Drink • Immunity Tea & Immunity Black Coffee"],
  ["Foods", "Ready to Cook • Raw Material of Natural Food"],
  ["Power", "Renewable Energy • Solar and Wind"],
  ["Water", "Clean Alkaline Water from the Air"],
];

/** Every section of this page, in order, for the guide near the top: [section id, name]. */
const pageGuide: [string, string][] = [
  ["products", "What's in Food & Foods"],
  ["motive", "Our Motive: Kissan Ki Jawan"],
  ["fpo", "FPO details and sign-up"],
  ["tender-tracks", "Apply for Tenders"],
  ["about", "About Us"],
  ["buy", "Buy Food & Foods"],
  ["divisions", "Our four divisions"],
  ["team", "Who runs the projects"],
  ["work-with-us", "Advisory Board & BPL family"],
  ["questions", "Questions people ask"],
  ["donate", "Help others: donate"],
];

export default function Home() {
  return (
    <>
      {/* Hero: the heading and what we do side by side from the same top line, then the two actions underneath both. */}
      <section className="container-x grid gap-8 pt-10 pb-14 md:pt-14 md:pb-20 lg:grid-cols-[2.1fr_1fr] lg:items-start lg:gap-x-12 lg:gap-y-10 lg:pt-16 lg:pb-24">
        {/* Three columns (number, name, bracket), so each lines up down the page and sits level with its row. */}
        <h1 className="rise display grid grid-cols-[auto_auto_1fr] items-center gap-x-[0.14em] sm:gap-x-[0.2em] gap-y-[0.08em] text-[clamp(2.7rem,5vw,4.5rem)] text-forest">
          {heroLines.map(([name, what], n) => (
            <Fragment key={name}>
              <span aria-hidden className="mt-[0.1em] grid h-[1.55em] w-[1.55em] place-items-center rounded-full bg-saffron text-[0.4em] leading-none text-white">
                {n + 1}
              </span>
              <span>{name} </span>
              {/* One line each; only phones are too narrow for that. */}
              <span className="text-[0.34em] leading-[1.25] text-balance text-leaf sm:pt-[0.4em] sm:text-[0.39em] sm:whitespace-nowrap lg:text-[max(0.285em,1.05rem)]">
                ({what})
              </span>
            </Fragment>
          ))}
        </h1>
        <p className="rise-1 max-w-[46ch] text-xl text-ink lg:pt-2">
          <span className="block">Food is ready to eat and drink.</span>
          Foods is ready to cook. We also make clean alkaline drinking water from the air, purified by oxidation
          cleaning, and power. Our aim is one complete meal for everyone, especially poor families, who get the full
          Food (Ready to Eat &amp; Drink) package for just ₹24 (Except Transport and Taxes).
        </p>
        <div className="rise-2 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            {/* One button, as the client asked. It goes to the kits, with the divisions right after them. */}
            <ButtonLink href="#buy" variant="donate">
              <span>See what we do, Purchase &amp; Donate Food (Ready to Eat &amp; Drink) &amp; Foods (Ready to Cook)</span>
            </ButtonLink>
          </div>
          <p className="rise-2 mt-3 max-w-[50ch] text-stone">
            Buy Food (Ready to Eat &amp; Drink) packages and give them to families in need yourself.
          </p>
          {/* Shows what is where on this page. */}
          <nav aria-labelledby="page-guide" className="mt-8 rounded-[1.5rem] border border-line bg-paper-2 p-5 md:p-7">
            <h2 id="page-guide" className="display text-3xl text-forest">Guide to this page</h2>
            <p className="mt-1 text-lg text-stone">Click a name to go straight to that section.</p>
            <ol className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {pageGuide.map(([id, label], n) => (
                <li key={id}>
                  <a href={`#${id}`} className="group flex items-center gap-3 py-1.5 text-lg font-semibold text-forest hover:text-leaf">
                    <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-base font-bold text-lime">{n + 1}</span>
                    <span className="underline decoration-leaf/50 underline-offset-4 group-hover:decoration-leaf">{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {/* What's in each package: three columns, one item per row. */}
          <dl id="products" className="mt-10 grid scroll-mt-28 gap-8 md:grid-cols-3">
            {inThePackage.map(([k, items]) => (
              <div key={k}>
                <dt className="display text-[clamp(2.2rem,3vw,2.7rem)] text-forest">
                  {k}{" "}
                  <span className="block text-[0.62em] leading-tight text-leaf">(Retort Packing{k === "Ready to Cook" ? " • Raw Material of Natural Food" : ""})</span>
                </dt>
                <dd>
                  <ol className="mt-4 space-y-3 text-stone">
                    {items.map(([name, inside], n) => (
                      <li key={name} className="flex gap-2.5">
                        <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime font-bold text-forest">{n + 1}</span>
                        <span>
                          <span className="text-xl font-semibold text-forest">{name}</span> <span className="text-lg">({inside})</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <KisanKiJawan compact />

      {/* FPO (Farmer Producer Organisations) */}
      <section id="fpo" className="scroll-mt-16 container-x pt-16 md:pt-20">
        <div className="shadow-card grid overflow-hidden rounded-[2rem] bg-forest text-paper lg:grid-cols-[1.1fr_1fr]">
          <div className="p-8 md:p-14">
            <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4rem)]">
              <span className="block text-[0.7em] leading-none text-lime">Only</span>
              Farmer Producer Organisations <span className="text-[0.55em] whitespace-nowrap text-lime">(FPO)</span>
            </h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-paper/85">
              We work only with <span className="text-lime">FPO</span> (Farmer Producer Organisations). They are at the heart of our work: we procure
              products directly from farmers&apos; organisations for our Food (Ready to Eat &amp; Drink) &amp; Foods (Ready to Cook) initiatives.
            </p>
            <p data-reveal className="mt-4 max-w-[52ch] text-paper/80">
              We will provide the verified production cost plus a 50% profit margin to the producer, ensuring fair
              compensation for farmers. All production costs must be disclosed transparently and supported by the
              necessary documentation.
            </p>
            <p data-reveal className="mt-4 max-w-[52ch] text-paper/80">Payments will be processed securely through banks.</p>
            <ol data-reveal-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "We will provide production cost + 50% profit margin.",
                "Transparent disclosure of production costs.",
                "Raw materials for Food (Ready to Eat & Drink) & Foods (Ready to Cook).",
                "Secure payments through banks.",
                "New FPO (Farmer Producer Organisations) are welcome worldwide.",
              ].map((t, n) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-sm font-bold text-forest">{n + 1}</span>
                  <span>{greenFpo(t, "text-lime")}</span>
                </li>
              ))}
            </ol>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              {/* One button: the details and the sign-up form are both on the FPO page. */}
              <ButtonLink href="/fpos" variant="light" plain><span>If you want details or for registering your Farmer Producer Organisation (<span className="text-leaf">FPO</span>) click here</span></ButtonLink>
            </div>
          </div>
          {/* On wide screens the four photos stack down the full height of the text, each still a wide landscape. */}
          <div className="px-6 pb-8 md:px-14 md:pb-14 lg:pt-14 lg:pr-14 lg:pl-0">
            <div data-reveal="zoom" className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:h-full">
              <FarmPhotos stack sizes="(min-width: 1024px) 36vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <TenderTracks only={["fpo", "foods"]} />

      {/* About us */}
      <section id="about" className="scroll-mt-20 bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="shadow-card self-center rounded-[2rem] bg-white p-6 md:p-10">
            <p className="display mb-5 text-center text-[clamp(1.8rem,3.2vw,2.6rem)] leading-none text-forest">We Stand Together</p>
            <Image
              src="/images/site/janamithra-logo.png"
              alt="The Janamithra logo: Boss of India, with doctor, engineer, lawyer, farmer, soldier, housewife, teacher, scientist and artist around it, and Janamithra written in English, Malayalam and Hindi"
              width={1242}
              height={1242}
              sizes="(min-width: 1024px) 36vw, 85vw"
              className="h-auto w-full"
            />
            <p className="display mt-5 text-center text-[clamp(1.8rem,3.2vw,2.6rem)] leading-none text-leaf">For the People</p>
          </div>
          <div className="flex flex-col justify-center">
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">About Us</h2>
            <p data-reveal className="mt-6 max-w-[60ch] text-lg">
              We make natural, organic food with no harmful chemicals. With{" "}
              <strong className="text-forest">One Nation, One Price (Except Transport and Taxes)</strong>, good food costs the same for everyone, in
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
              Can&apos;t register online? A participating local Christian church will help you. Our work is managed by Group 4S
              (Ex-Military Teams), for a fair and hunger-free society.
            </p>
            <p data-reveal className="display mt-6 text-[clamp(1.6rem,2.6vw,2.1rem)] text-leaf">
              One Nation. One Price. <span className="inline-block text-[0.75em]">(Except Transport and Taxes)</span>
            </p>
            <dl data-reveal-stagger className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
              {[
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

      {/* Buy Food & Foods: one kit, one meal. For everyday buyers, kept apart from the FPO tenders. */}
      <section id="buy" aria-labelledby="buy-heading" className="scroll-mt-28 container-x py-20 md:py-28">
        <div data-reveal className="mb-12 flex flex-col gap-5 rounded-[2rem] bg-water p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <p className="max-w-[56ch] text-lg text-forest">
            A BPL family? Register online or through a participating local Christian church under the supervision of our
            authorised Group 4S (Ex-Military Teams) representatives. The buy buttons open WhatsApp with your order, and our team replies.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/registration-portal/bpl-family">Register a BPL family</ButtonLink>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            {/* The other side of the bucket, with the two Bible verses. */}
            <div data-reveal="zoom" className="shadow-card relative mb-8 aspect-[1122/1402] w-full max-w-[24rem] overflow-hidden rounded-[2rem]">
              <Image
                src={img("/images/site/bucket-bible-verses.webp", 800)}
                alt="The other side of the bucket, with two Bible verses. Believe in the Lord Jesus, and then you will be saved, with your household. Acts 16:31. And there is no salvation in any other. For there is no other name under heaven given to men, by which it is necessary for us to be saved. Acts 4:12."
                fill
                sizes="(min-width: 640px) 24rem, 90vw"
                className="object-cover"
              />
            </div>
            <h2 id="buy-heading" data-reveal className="display max-w-[14ch] text-[clamp(2.8rem,6vw,5rem)] text-forest">Healthy Food for All</h2>
            <p className="display mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] text-leaf">One Kit, One Meal</p>
          </div>
          <div className="max-w-[52ch] text-lg text-stone lg:self-end">
            <p className="text-xl text-forest">
              Buy a kit for your family, or buy it and donate it to a family in need. You can see everything in each kit
              below.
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
                {/* Says which kit the picture is, so Food and Foods aren't mixed up. */}
                <p className="display mb-4 text-center text-[clamp(1.5rem,2.2vw,1.9rem)] text-forest">
                  {p.name} <span className="whitespace-nowrap text-leaf">{p.kind}</span>
                </p>
                <PackGallery packs={[{ name: p.set.alt.split(":")[0], image: p.set.image, alt: p.set.alt }]} itemClass="mx-auto w-full max-w-md" sizes="(min-width: 768px) 36vw, 92vw" />
                <p className="mt-3 text-center text-sm text-stone">Tap the picture to see it full size.</p>
                {/* The price worked out as a sum: packs + packing materials = the full kit. */}
                <div className="mt-6 rounded-[1.5rem] bg-forest p-5 text-paper sm:p-6">
                  <p className="mb-3 font-semibold text-paper">
                    Price <span className="font-normal text-paper/85">(Except Transport and Taxes)</span>
                  </p>
                  <dl className="grid max-w-md grid-cols-[1.5rem_1fr_auto] items-baseline gap-x-2 gap-y-1.5 text-paper/85">
                    {p.sum.map(([k, v], n) => (
                      <div key={k} className="contents">
                        <span aria-hidden className="text-lg font-semibold text-lime">{n > 0 ? "+" : ""}</span>
                        <dt>{k}</dt>
                        <dd className="text-right font-semibold text-paper">{v}</dd>
                      </div>
                    ))}
                    <span aria-hidden className="col-span-3 my-1.5 border-t border-paper/30" />
                    <div className="contents">
                      <span aria-hidden className="text-lg font-semibold text-lime">=</span>
                      <dt className="font-semibold text-paper">
                        Full kit total <span className="block text-sm font-normal text-paper/85">(Except Transport and Taxes)</span>
                      </dt>
                      <dd className="display text-right text-4xl leading-none text-lime sm:text-5xl">₹{p.price}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-paper/85">
                    Or buy any single item for <strong className="text-paper">₹{p.itemPrice}</strong> (Except Transport and Taxes).
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-paper/15 pt-5">
                    <ButtonLink href={waLink(`Hello, I would like to buy the ${p.name} ${p.kind} kit for ₹${p.price} (Except Transport and Taxes).`)} variant="light">Purchase, ₹{p.price} (Except Transport and Taxes)</ButtonLink>
                    <ButtonLink href={waLink(`Hello, I would like to buy the ${p.name} ${p.kind} kit for ₹${p.price} (Except Transport and Taxes) and donate it to a family in need.`)} variant="donate">Buy &amp; donate</ButtonLink>
                  </div>
                </div>
                <p className="mt-4 text-stone">
                  Registered BPL families pay <strong className="text-forest">₹{p.bplPrice}</strong> (Except Transport and Taxes) for the full kit.
                </p>
              </div>
              <div className="flex flex-col p-7 md:p-10">
                <h3 className="display text-5xl text-forest">{p.name}</h3>
                {/* Written the same way as the hero: (what it is • what it holds). */}
                <p className="mt-1 text-lg font-semibold text-leaf">
                  ({p.kind.slice(1, -1)} • Retort Packing • {p.note})
                </p>
                {p.life ? <p className="mt-1 font-semibold text-forest">{p.life}</p> : null}
                <p className="mt-3 text-lg text-forest">{p.plain}</p>
                <p className="mt-1 text-stone">
                  Buy the full kit, or any single item for <strong className="text-forest">₹{p.itemPrice}</strong> (Except Transport and Taxes).
                </p>
                <div className={`mt-6 grid gap-6 ${p.groups.length > 1 ? "xl:grid-cols-2" : ""}`}>
                  {p.groups.map((g, gi) => {
                    // Numbered straight through both lists, 1 to 5 for Food.
                    const before = p.groups.slice(0, gi).reduce((n, x) => n + x.items.length, 0);
                    return (
                    <div key={g.title}>
                      <h4 className="font-semibold text-forest">{g.title}</h4>
                      <ol start={before + 1} className="mt-3 space-y-3">
                        {g.items.map((i, n) => (
                          <li key={i.name} className="flex gap-3">
                            <span className="display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-lg text-forest" aria-hidden>
                              {before + n + 1}
                            </span>
                            <span>
                              <span className="block font-semibold text-forest">{i.name}</span>
                              <span className="text-stone">{i.text}</span>
                              <a
                                href={waLink(`Hello, I would like to buy one ${i.name} (${p.name} ${p.kind}) for ₹${p.itemPrice} (Except Transport and Taxes).`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 block w-fit font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf"
                              >
                                Buy this item, ₹{p.itemPrice} (Except Transport and Taxes)
                              </a>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="scroll-mt-20 container-x py-20 md:py-28">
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
                {d.slug === "maliakkal-foundation" ? (
                  <span className="transition-[translate] duration-300 group-hover:translate-x-2">
                    <span className="display mb-3 block text-[clamp(1.5rem,2.4vw,2rem)] text-leaf">Charity is our mission</span>
                    <MalaJohnsonLogo className="w-64 md:w-72" />
                  </span>
                ) : (
                <span className={`display text-[clamp(2rem,3.6vw,3rem)] text-forest transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-leaf ${d.org ? "normal-case" : ""}`}>
                  {d.name}
                  {d.badge ? (
                    <span className="ml-3 inline-block -translate-y-[0.12em] rounded-full bg-leaf px-3 py-1.5 align-middle text-xl leading-none whitespace-nowrap text-white">
                      {d.badge}
                    </span>
                  ) : null}
                  {d.org ? <span className="mt-1 block text-[0.6em] text-leaf">{d.org}</span> : null}
                  {d.note ? <span className="mt-1 block text-[0.65em] text-leaf">{d.note}</span> : null}
                </span>
                )}
                <span className={`max-w-[46ch] text-lg md:text-xl ${d.slug === "maliakkal-international-group" ? "font-semibold text-saffron-2" : "text-stone"}`}>{d.summary}</span>
                <span className="relative hidden h-24 w-36 overflow-hidden rounded-2xl md:block">
                  <Image src={img(d.image, 400)} alt="" fill sizes="144px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Who runs the projects */}
      <section id="team" className="scroll-mt-20 bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">Who runs the projects</h2>
            <p className="mt-3 max-w-[52ch] text-paper/75">
              From farm to family, everyone shares the work. Each has its own role and responsibilities.
            </p>
            <div className="mt-8">
              <ProjectTeam dark />
            </div>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section id="work-with-us" className="scroll-mt-20 container-x py-20 md:py-28">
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
                ["Pay the Fee for Tenders", "₹2,024 (Except Transport and Taxes) + 18% GST for each tender you apply for, paid online. The Advisory Board has its own fee: ₹2,024 (Except Taxes), after we confirm."],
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
            {registrations.map((r) =>
              r.href === "/registration-portal/advisory-board" ? (
              // The Advisory Board, with Power, Water, Food and Foods shown as four separate choices.
              <li key={r.name} className="rounded-[1.5rem] border border-line bg-paper-2 p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display text-3xl text-forest">{r.name}</h3>
                  <p className="display text-3xl text-leaf">
                    {r.fee} <span className="inline-block text-base">{ADVISORY_FEE_NOTE}</span>
                  </p>
                </div>
                <p className="mt-3 max-w-[52ch] text-stone">{r.text}</p>
                <p className="mt-2 text-sm text-stone/80">{r.note}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {Object.entries(advisorDivisions).map(([key, label]) => (
                    <li key={key} className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-paper p-5">
                      <Link href={`${r.href}?division=${key}`} className="group flex flex-col gap-3">
                        <span className="display text-2xl leading-tight text-forest group-hover:text-leaf">
                          {label.split(" (")[0]} <span className="text-base text-leaf">for public</span>
                          {/* The same words as beside each name at the top of the page. */}
                          <span className="mt-1 block text-lg leading-snug text-leaf">({heroLines.find(([name]) => name.toLowerCase() === key)?.[1]})</span>
                        </span>
                        <ButtonLabel>Register</ButtonLabel>
                      </Link>
                      <a
                        href={advisoryTermsPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-leaf underline decoration-leaf underline-offset-4 hover:text-forest"
                      >
                        Click here for terms and conditions
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              ) : (
              <li key={r.name}>
                <Link href={r.href} className="lift group block rounded-[1.5rem] border border-line bg-paper-2 p-7 hover:border-leaf/50">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="display text-3xl text-forest group-hover:text-leaf">{r.name}</h3>
                    {r.fee ? <p className="display text-3xl text-leaf">
                    {r.fee} <span className="inline-block text-base">{ADVISORY_FEE_NOTE}</span>
                  </p> : null}
                  </div>
                  <p className="mt-3 max-w-[52ch] text-stone">{r.text}</p>
                  {r.fee ? <p className="mt-2 text-sm text-stone/80">{r.note}</p> : null}
                  <ButtonLabel className="mt-5">Register</ButtonLabel>
                </Link>
              </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="questions" className="scroll-mt-20 bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Questions people ask</h2>
            <div className="shadow-card mt-10 overflow-hidden rounded-[1.5rem] bg-forest text-paper">
              <div data-reveal="zoom" className="relative aspect-[16/10]">
                <Image src={img("/images/site/need-an-answer.png", 800)} alt="Young children standing with empty cooking pots" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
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
      <section id="donate" className="scroll-mt-20 container-x py-20 md:py-28">
        <div className="shadow-card relative isolate overflow-hidden rounded-[2rem] bg-forest">
          <Image src={img("/images/site/help-others-children.webp", 1600)} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-65" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
          <div className="flex min-h-[32rem] flex-col justify-end p-8 md:p-14 [&_p]:[text-shadow:0_1px_12px_rgb(0_0_0/0.6)]">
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
