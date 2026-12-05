import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Check, Church, Flame, Leaf, Video } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { bplBenefits, foodRange, photo, retort, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food and Foods: ready to eat and ready to cook",
  description:
    "Five ready-to-eat products at ₹24 each, ₹124 with the bucket, and ready-to-cook millets, rice, wheat, vegetables and fruits. Retort packed to keep for years. ₹24 for the full package for registered BPL families.",
  alternates: { canonical: "/projects/food" },
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const orderLink = waLink("Hello, I would like to order the Food package. Please share the details.");

const priceRows: [string, string][] = [
  ["Each product (MRP)", rupees(foodRange.itemPrice)],
  ["All five products", rupees(foodRange.basePrice)],
  ["Bucket and packing", rupees(foodRange.packing)],
];

const foodsRules = {
  making: [
    "Every product is dehydrated before it is packed.",
    "The range covers millets, rice, wheat, vegetables and fruits.",
    "Everything is retort packed.",
    "Quality, quantity, hygiene and food safety are kept up through production and packing.",
  ],
  support: [
    "We give FPOs the machinery and technology they need, on approved requests.",
    "We hold online video meetings for technical guidance, training and advice.",
  ],
  packing: [
    "We use plastic-free packing wherever it works with retort packing.",
    "The outer cover shows only our logo and address, and the details the law requires.",
  ],
  label: [
    ["Manufactured for", "Maliakkal Groups"],
    ["Manufactured by", "The FPO that made it"],
    ["Ingredients", "The complete list"],
    ["Other details", "Every product and maker detail the law requires"],
  ] as [string, string][],
};

const quality = [
  "Every manufacturing and production unit is watched by CCTV cameras.",
  "Production is carried out under approved supervision and quality control.",
  "We check raw materials, water sources, how the food is made, and how it is packed.",
  "Anything not allowed, or not following the production rules, is strictly forbidden.",
];

export default function FoodPage() {
  const f = foodRange;
  return (
    <>
      <PageHero
        title="Food and Foods"
        intro={`Healthy food, made by FPOs and retort packed to keep for years. Food is five ready-to-eat products at ${rupees(f.itemPrice)} each. Foods is ready-to-cook grains, vegetables and fruits. Registered BPL families get the full package for just ${rupees(f.bplPrice)}.`}
        image={photo("1589778655375-3e622a9fc91c")}
        alt="A thali of rice, flatbread and small bowls of curries"
      >
        <ButtonLink href={orderLink}>Order on WhatsApp</ButtonLink>
        <ButtonLink href="#bpl" variant="outline">
          BPL families: {rupees(f.bplPrice)}
        </ButtonLink>
      </PageHero>

      <section className="bg-forest text-paper">
        <div className="container-x py-14 md:py-16">
          <ul data-reveal-stagger className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
            {f.promises.map((p) => (
              <li key={p} className="flex gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Food: the five products */}
      <section id="ready-to-eat" className="scroll-mt-28 container-x py-16 md:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Food</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">food.maliakkalgroup.com · Ready to eat and drink</p>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">
              Five products, {rupees(f.itemPrice)} each, sold together in one bucket. Every one is retort packed, so it
              keeps for years without a fridge.
            </p>
          </div>
          <div data-reveal="zoom" className="shadow-card relative aspect-[3/2] overflow-hidden rounded-[2rem]">
            <Image src="/images/site/food-products.webp" alt="Bowls of immunity herbs, stevia, goat milk powder, natural tea, black coffee, jackfruit seed coffee powder, noodles, dehydrated vegetables, pickles, dried fruits, rice, wheat, millets and grains" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>

        <ul data-reveal-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f.readyToEat.map((p) => (
            <li key={p.name} className="rounded-[1.5rem] bg-paper-2 p-6">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-forest">
                <Leaf className="h-5 w-5 shrink-0 text-leaf" aria-hidden />
                {p.name}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-stone">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-[1.5rem] bg-forest p-6 text-paper">
            <div>
              <h3 className="text-xl font-semibold text-lime">Price</h3>
              <dl className="mt-3 divide-y divide-paper/15">
                {priceRows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2">
                    <dt className="text-paper/80">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold">Full package</dt>
                  <dd className="display text-3xl text-lime">{rupees(f.price)}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-paper/80">Registered BPL families</dt>
                  <dd className="display text-3xl text-lime">{rupees(f.bplPrice)}</dd>
                </div>
              </dl>
            </div>
            <p className="mt-4 text-sm text-paper/70">The same price everywhere: One Nation One Price.</p>
          </li>
        </ul>
      </section>

      {/* Retort packing */}
      <section id="retort" className="scroll-mt-28 bg-water">
        <div className="container-x py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Retort packing</h2>
              <p data-reveal className="mt-5 max-w-[48ch] text-lg text-forest">{retort.what}</p>
              <div className="mt-8 rounded-[1.5rem] bg-paper p-6">
                <h3 className="flex items-center gap-2 text-xl font-semibold text-forest">
                  <Flame className="h-5 w-5 text-saffron-2" aria-hidden />
                  How to make it with hot water
                </h3>
                <dl className="mt-4 space-y-4">
                  {retort.prepare.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-forest">{k}</dt>
                      <dd className="mt-0.5 text-stone">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-stone">Always follow the steps printed on the pack.</p>
              </div>
            </div>
            <ul data-reveal-stagger className="grid content-start gap-4 sm:grid-cols-2">
              {retort.benefits.map(([t, d]) => (
                <li key={t} className="rounded-[1.5rem] bg-paper-2 p-6">
                  <h3 className="display text-2xl text-forest">{t}</h3>
                  <p className="mt-2 text-stone">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Foods: ready to cook */}
      <section id="ready-to-cook" className="scroll-mt-28 container-x py-16 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="zoom" className="shadow-card relative aspect-[3/2] overflow-hidden rounded-[2rem] lg:order-2">
            <Image src="/images/site/foods-ready-to-cook-range.webp" alt="Bowls of grains, millets and rice, a basket of fresh vegetables, and a plate of dried fruit slices" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Foods</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">foods.maliakkalgroup.com · Ready to cook</p>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">
              Millets, rice, wheat, vegetables and fruits, made by FPOs. Everything is dehydrated, then retort packed.
              Just add hot water to cook.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {f.readyToCook.map((p) => (
                <li key={p.name} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">
                  {p.name}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex gap-2.5 rounded-[1.5rem] border border-leaf/30 bg-lime/20 p-5 text-forest">
              <Church className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
              <span>To buy Food or Foods, register online or through a participating local church.</span>
            </p>
          </div>
        </div>

        <h3 className="display mt-16 text-3xl text-forest">For FPOs who make Foods</h3>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="rounded-[1.5rem] bg-paper-2 p-6">
            <h4 className="text-lg font-semibold text-forest">How it is made</h4>
            <ul className="mt-3 space-y-2">
              {foodsRules.making.map((t) => (
                <li key={t} className="flex gap-2 text-stone">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] bg-paper-2 p-6">
            <h4 className="flex items-center gap-2 text-lg font-semibold text-forest">
              <Video className="h-5 w-5 text-leaf" aria-hidden />
              Machines and support
            </h4>
            <ul className="mt-3 space-y-2">
              {foodsRules.support.map((t) => (
                <li key={t} className="flex gap-2 text-stone">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] bg-paper-2 p-6">
            <h4 className="text-lg font-semibold text-forest">Packing and labels</h4>
            <ul className="mt-3 space-y-2">
              {foodsRules.packing.map((t) => (
                <li key={t} className="flex gap-2 text-stone">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-forest">The front and back of every pack show:</p>
            <dl className="mt-2 divide-y divide-line text-sm">
              {foodsRules.label.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-1.5">
                  <dt className="text-stone">{k}</dt>
                  <dd className="text-right font-semibold text-forest">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* BPL families */}
      <section id="bpl" className="scroll-mt-28 container-x pb-20 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="shadow-card rounded-[2rem] bg-forest p-8 text-paper md:p-10">
            <h2 data-reveal className="display text-4xl">For BPL families</h2>
            <p className="display mt-6 text-7xl text-lime">{rupees(f.bplPrice)}</p>
            <p className="mt-2 text-lg">for the full Food package</p>
            <ul className="mt-6 space-y-2.5">
              {bplBenefits.map((b) => (
                <li key={b} className="flex gap-2.5 text-paper/85">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/registration-portal/bpl-family" variant="light">
                Register your family
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline-light">
                Call {site.phone}
              </ButtonLink>
            </div>
          </div>

          <div id="quality" className="shadow-card scroll-mt-28 rounded-[2rem] bg-paper-2 p-8 md:p-10">
            <h2 data-reveal className="display text-4xl text-forest">Quality control</h2>
            <p className="mt-3 text-stone">How we make sure every pack is safe and good.</p>
            <ul className="mt-6 space-y-3">
              {quality.map((q) => (
                <li key={q} className="flex gap-3 text-forest">
                  <Camera className="mt-1 h-4.5 w-4.5 shrink-0 text-leaf" aria-hidden />
                  {q}
                </li>
              ))}
            </ul>
            <ButtonLink href={orderLink} className="mt-8">
              Order on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
