import type { Metadata } from "next";
import Image from "next/image";
import { Check, Church, Leaf } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { foodRange, img, photo, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food and Foods: ready to eat and ready to cook",
  description:
    "Organic, chemical-free ready-to-eat and ready-to-cook food with a 5-year shelf life. ₹124 a pack, the same price worldwide; ₹24 for registered BPL families. Register online or through a participating church.",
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
  note,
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
  note: string;
  image: string;
  alt: string;
  flip?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-28 container-x py-16 md:py-24">
      <div className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div data-reveal="zoom" className="shadow-card relative aspect-[3/2] overflow-hidden rounded-[2rem]">
          <Image src={img(image)} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">{name}</h2>
          <p className="mt-1 text-lg font-semibold text-leaf">
            {web} · {kind}
          </p>
          <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">{intro}</p>
          <ul data-reveal-stagger className="mt-8 grid gap-4 sm:grid-cols-2">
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
          <p className="mt-6 flex gap-2.5 rounded-[1.5rem] border border-leaf/30 bg-lime/20 p-5 text-forest">
            <Church className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
            <span>{note}</span>
          </p>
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
        intro={`Made with more than 22 herbs that build immunity, and retort packed to keep for at least ${f.shelfLife}. Fully organic and chemical-free. One pack, one price, everywhere: ${rupees(f.price)}. Register online or through a participating local church.`}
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
        intro={`Open the pack and enjoy. Two herbal drinks made with more than 22 herbs to build immunity, each with 24 items, and retort packed for a shelf life of ${f.shelfLife}. The same price worldwide: One Nation One Price.`}
        items={f.readyToEat}
        note="To buy Food, register online or through a participating local church."
        image="/images/site/food-products.webp"
        alt="Bowls of immunity herbs, stevia, goat milk powder, natural tea, black coffee, jackfruit seed coffee powder, noodles, dehydrated vegetables, pickles, dried fruits, rice, wheat, millets and grains"
      />

      <div className="bg-paper-2">
        <Range
          id="ready-to-cook"
          name="Foods"
          web="foods.maliakkalgroup.com"
          kind="Ready to cook"
          intro={`Noodles, vegetables, fruits, rice and grains. Vegetables and fruits are dehydrated naturally, with no chemicals, so they keep their goodness and are quick to cook. Retort packing keeps every pack good for at least ${f.shelfLife}.`}
          items={f.readyToCook}
          note="To buy Foods, register online or through a participating local church."
          image="/images/site/foods-ready-to-cook-range.webp"
          alt="Bowls of grains, millets and rice, a basket of fresh vegetables, and a plate of dried fruit slices"
          flip
        />
      </div>

      <section id="bpl" className="scroll-mt-28 container-x py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="shadow-card rounded-[2rem] bg-paper-2 p-8 md:p-10">
            <h2 data-reveal className="display text-4xl text-forest">One Nation One Price</h2>
            <p className="display mt-6 text-7xl text-leaf">{rupees(f.price)}</p>
            <p className="mt-2 text-lg text-forest">
              a pack: {rupees(f.basePrice)} plus {rupees(f.packing)} for bulk packing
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
              Register first with valid documents, such as your BPL ration card and an ID proof, online or through a
              participating local church. Once we have checked them, every pack you buy is {rupees(f.bplPrice)}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/registration-portal/bpl-family" variant="light">
                Register online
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
