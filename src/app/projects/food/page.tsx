import type { Metadata } from "next";
import Image from "next/image";
import { Apple, Camera, Carrot, Check, Church, Flame, Leaf, Package, Sun, Video } from "lucide-react";
import { PackGallery } from "@/components/PackGallery";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { bplBenefits, foodRange, photo, retort, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)",
  description:
    "Food (Ready to Eat & Drink): ₹24 each, individually packed in one kit for a complete meal, ₹148 (Except Transport and Taxes). Foods (Ready to Cook): dehydrated items, 1 kg each at ₹124, ₹524 for the full package (Except Transport and Taxes). Retort packed, with a proposed shelf life of 5 to 25 years. BPL families: ₹24 for Food, ₹124 for Foods (Except Transport and Taxes).",
  alternates: { canonical: "/projects/food" },
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const orderLink = waLink("Hello, I would like to order the Food (Ready to Eat & Drink) package. Please share the details.");

const priceRows: [string, string][] = [
  ["Each product (MRP)", rupees(foodRange.itemPrice)],
];

const foodsRules = {
  making: [
    "Every product is dehydrated before it is packed.",
    "The range: mixed millets and pulses, mixed rice, vegetables and fruits.",
    "Everything is retort packed.",
    "Quality, quantity, hygiene and food safety are kept up through production and packing.",
  ],
  support: [
    "We give FPO (Farmer Producer Organisations) the machinery and technology they need, on approved requests.",
    "We hold online video meetings for technical guidance, training and advice.",
  ],
  packing: [
    "We use plastic-free packing wherever it works with retort packing.",
    "The outer cover shows only our logo and address, and the details the law requires.",
  ],
  label: [
    ["Manufactured for", "Maliakkal Groups"],
    ["Manufactured by", "The Farmer Producer Organisation (FPO) that made it"],
    ["Ingredients", "The complete list"],
    ["Other details", "Every product and maker detail the law requires"],
  ] as [string, string][],
};

/** Dehydrating: highlighted on the Food page. */
const dehydrated: { icon: typeof Sun; title: string; text: string }[] = [
  { icon: Sun, title: "Dehydrated foods", text: "Water is gently taken out, so the food keeps its goodness and is light to store and carry." },
  { icon: Apple, title: "Dehydrated fruits", text: "24 fruits, including jackfruit, in our mixed fruits. Fruits are also part of the Foods (Ready to Cook) range." },
  { icon: Carrot, title: "Dehydrated vegetables", text: "24 vegetables in our pickle, and vegetables ready to cook in the Foods (Ready to Cook) range." },
];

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
        title="Food (Ready to Eat & Drink) & Foods (Ready to Cook)"
        intro={`Healthy food for all, made by FPO (Farmer Producer Organisations) and retort packed. Food (Ready to Eat & Drink) is ${rupees(f.itemPrice)} (Except Transport and Taxes) an item, for a complete meal. Foods (Ready to Cook) is dehydrated items of ${f.foods.weight} each at ${rupees(f.foods.itemPrice)} (Except Transport and Taxes), ${rupees(f.foods.price)} for the full package (Except Transport and Taxes). Registered BPL families get the full Food (Ready to Eat & Drink) package for just ${rupees(f.bplPrice)} (Except Transport and Taxes), and the full Foods (Ready to Cook) package for ${rupees(f.foods.bplPrice)} (Except Transport and Taxes).`}
        image={photo("1589778655375-3e622a9fc91c")}
        alt="A thali of rice, flatbread and small bowls of curries"
      >
        <ButtonLink href={orderLink}>Order on WhatsApp</ButtonLink>
        <ButtonLink href="/projects/food-security" variant="outline">Global Food Security Mission</ButtonLink>
        <ButtonLink href="#bpl" variant="outline">
          BPL families: {rupees(f.bplPrice)} (Except Transport and Taxes)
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
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Food (Ready to Eat &amp; Drink)</h2>
            <p className="mt-1 text-lg font-semibold text-forest">Long Shelf Life. Immunity Tea &amp; Immunity Black Coffee.</p>
            <p className="mt-1 text-lg font-semibold text-leaf">Website: food.maliakkalgroup.com</p>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">
              Food (Ready to Eat & Drink) &amp; Foods (Ready to Cook) are given out in one kit. The Food kit has both food and drinks, enough for{" "}
              <strong className="text-forest">a single meal</strong>. Each product costs {rupees(f.itemPrice)} (Except Transport and Taxes), and every
              one is retort packed, so it keeps without a fridge.
            </p>
            <p className="mt-4 flex max-w-[52ch] gap-2.5 font-semibold text-forest">
              <Package className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
              {f.shelfLife.text}
            </p>
          </div>
          <div data-reveal="zoom" className="shadow-card relative mx-auto aspect-[1122/1402] w-full max-w-[26rem] overflow-hidden rounded-[2rem]">
            <Image src={f.bucket.image} alt={f.bucket.alt} fill sizes="(min-width: 1024px) 26rem, 90vw" className="object-cover" />
          </div>
        </div>

        <ul data-reveal-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f.readyToEat.map((p) => (
            <li key={p.name} className="rounded-[1.5rem] bg-paper-2 p-6">
              <div className="relative mb-5 aspect-[1122/1402] overflow-hidden rounded-[1.25rem]">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              </div>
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
              <h3 className="text-xl font-semibold text-lime">
                Price <span className="block text-base font-normal text-paper/85">(Except Transport and Taxes)</span>
              </h3>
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
            <p className="mt-4 text-sm text-paper/70">The same price everywhere: One Nation One Price (Except Transport and Taxes).</p>
          </li>
        </ul>

        <div id="tea-ingredients" className="mt-12 scroll-mt-28 rounded-[2rem] border border-line bg-paper-2 p-7 md:p-10">
          <h3 className="display text-[clamp(2rem,4vw,3rem)] text-forest">Herbal immunity tea: ingredients</h3>
          <p className="mt-2 text-lg text-stone">
            {f.teaIngredients.length} herbs and spices. Each one&apos;s share of the blend:
          </p>
          <table className="mt-6 w-full text-left">
            <caption className="sr-only">Ingredients of the herbal immunity tea, with each one&apos;s share of the blend</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Ingredient</th>
                <th scope="col">Share</th>
              </tr>
            </thead>
            <tbody className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {f.teaIngredients.map(([name, pct]) => (
                <tr key={name} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                  <th scope="row" className="text-lg font-normal text-forest">{name}</th>
                  <td className="text-lg font-semibold text-forest tabular-nums">{pct}%</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-forest pt-3 sm:max-w-[calc(50%-1.25rem)] lg:max-w-[calc(33.333%-1.7rem)]">
                <th scope="row" className="text-lg font-semibold text-forest">Total</th>
                <td className="display text-2xl text-forest">{f.teaIngredients.reduce((sum, [, pct]) => sum + pct, 0)}%</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-12 rounded-[2rem] bg-lime/25 p-7 md:p-10">
          <h3 className="display text-[clamp(2rem,4vw,3rem)] text-forest">Dehydrated foods, fruits &amp; vegetables</h3>
          <p className="mt-3 max-w-[60ch] text-lg text-forest">
            Dehydrating is at the heart of Food (Ready to Eat & Drink) &amp; Foods (Ready to Cook). It keeps the goodness in, with no chemicals, and makes the food
            easy to store for a long time.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {dehydrated.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[1.5rem] bg-paper p-6">
                <Icon className="h-7 w-7 text-leaf" aria-hidden />
                <h4 className="display mt-3 text-2xl text-forest">{title}</h4>
                <p className="mt-2 text-stone">{text}</p>
              </li>
            ))}
          </ul>
        </div>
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

      {/* Foods (Ready to Cook) */}
      <section id="ready-to-cook" className="scroll-mt-28 container-x py-16 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <PackGallery packs={f.readyToCook.map(({ name, image, alt }) => ({ name, image, alt }))} cols={2} sizes="(min-width: 1024px) 22vw, 45vw" />
            <p className="mt-4 text-center text-sm text-stone">Tap a pack to see it full size.</p>
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Foods (Ready to Cook)</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">Website: foods.maliakkalgroup.com</p>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">{f.foodsDescription}</p>
            <table className="mt-6 w-full max-w-[30rem] overflow-hidden rounded-[1.25rem] bg-paper-2 text-left">
              <thead>
                <tr className="bg-forest text-paper">
                  <th scope="col" className="px-5 py-3 font-semibold">Particulars</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {f.foodsDetails.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="px-5 py-3 font-normal text-stone">{k}</th>
                    <td className="px-5 py-3 font-semibold text-forest">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="mt-6 flex flex-wrap gap-2">
              {f.readyToCook.map((p) => (
                <li key={p.name} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">
                  {p.name}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex gap-2.5 rounded-[1.5rem] border border-leaf/30 bg-lime/20 p-5 text-forest">
              <Church className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
              <span>Register online or through a participating local Christian church under the supervision of our authorised Group 4S (Ex-Military Teams) representatives.</span>
            </p>
          </div>
        </div>

        <h3 className="display mt-16 text-3xl text-forest">For FPO (Farmer Producer Organisations) who make Foods (Ready to Cook)</h3>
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
            <h4 className="text-lg font-semibold text-forest">Packing &amp; labels</h4>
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
            <p className="mt-2 text-lg">(Except Transport and Taxes)</p>
            <p className="text-lg">for the full Food (Ready to Eat & Drink) package</p>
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
