import type { Metadata } from "next";
import Image from "next/image";
import { Check, Leaf } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { foodRange, img, photo, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food and Foods: ready to eat and ready to cook",
  description:
    "Organic, chemical-free ready-to-eat and ready-to-cook food with a 5-year shelf life. ₹124 a pack, the same price worldwide; ₹24 for registered BPL families.",
  alternates: { canonical: "/projects/food" },
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Range({
  id,
  name,
  web,
  kind,
  intro,
  items,
  image,
  alt,
  flip = false,
}: {
  id: string;
  name: string;
  web: string;
  kind: string;
  intro: string;
  items: { name: string; text: string }[];
  image: string;
  alt: string;
  flip?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-28 container-x py-16 md:py-24">
      <div className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div data-reveal="zoom" className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={img(image)} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">{name}</h2>
          <p className="mt-1 text-lg font-semibold text-leaf">
            {web} · {kind}
          </p>
          <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">{intro}</p>
          <ul data-reveal-stagger className="mt-8 space-y-4">
            {items.map((p) => (
              <li key={p.name} className="lift rounded-[1.5rem] bg-paper-2 p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-forest">
                  <Leaf className="h-4.5 w-4.5 shrink-0 text-leaf" aria-hidden />
                  {p.name}
                </h3>
                <p className="mt-1 text-stone">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function FoodPage() {
  const f = foodRange;
  return (
    <>
      <PageHero
        title="Food and Foods"
        intro={`Fully organic, chemical-free food that builds immunity and keeps for at least ${f.shelfLife}, thanks to retort packing. One pack, one price, everywhere: ${rupees(f.price)}.`}
        image={photo("1589778655375-3e622a9fc91c")}
        alt="A thali of rice, flatbread and small bowls of curries"
      >
        <ButtonLink href={waLink("Hello, I would like to order Food / Foods packs. Please share the details.")}>Order on WhatsApp</ButtonLink>
        <ButtonLink href="#bpl" variant="outline">
          BPL families: {rupees(f.bplPrice)} a pack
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

      <Range
        id="ready-to-eat"
        name="Food"
        web="food.maliakkalgroup.com"
        kind="Ready to eat and drink"
        intro="Open the pack and enjoy. Herbal drinks made to build immunity, and pickle and fruit that keep for years."
        items={f.readyToEat}
        image="/images/site/food-ready-to-eat.png"
        alt="A hand passing a bowl of hot cooked food to another person"
      />

      <div className="bg-paper-2">
        <Range
          id="ready-to-cook"
          name="Foods"
          web="foods.maliakkalgroup.com"
          kind="Ready to cook"
          intro="Vegetables and fruits are dehydrated naturally, with no chemicals, so they keep their goodness and are quick to cook."
          items={f.readyToCook}
          image="/images/site/foods-ready-to-cook.png"
          alt="Baskets of fresh vegetables and fruit: beans, tomatoes, chillies, ginger, sweet potatoes and more"
          flip
        />
      </div>

      <section id="bpl" className="scroll-mt-28 container-x py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="shadow-card rounded-[2rem] bg-paper-2 p-8 md:p-10">
            <h2 data-reveal className="display text-4xl text-forest">One Nation One Price</h2>
            <p className="display mt-6 text-7xl text-leaf">{rupees(f.price)}</p>
            <p className="mt-2 text-lg text-forest">
              a pack: {rupees(f.basePrice)} plus {rupees(f.packing)} for packing
            </p>
            <p className="mt-4 text-stone">The same price in every state and every country.</p>
            <ButtonLink href={waLink("Hello, I would like to order Food / Foods packs. Please share the details.")} className="mt-8">
              Order on WhatsApp
            </ButtonLink>
          </div>
          <div className="shadow-card rounded-[2rem] bg-forest p-8 text-paper md:p-10">
            <h2 data-reveal className="display text-4xl">For BPL families</h2>
            <p className="display mt-6 text-7xl text-lime">{rupees(f.bplPrice)}</p>
            <p className="mt-2 text-lg">a pack, for families below the poverty line</p>
            <p className="mt-4 text-paper/80">
              Register first with valid documents, such as your BPL ration card and an ID proof. Once we have checked
              them, every pack you buy is {rupees(f.bplPrice)}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={waLink(`Hello, I would like to register as a BPL family for Food and Foods packs at ${rupees(f.bplPrice)}. I will send my documents.`)}
                variant="light"
              >
                Register on WhatsApp
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline-light">
                Call {site.phone}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
