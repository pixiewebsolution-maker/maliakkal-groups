import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { foodProducts } from "@/lib/portal";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Global Food Security Mission",
  description:
    "Our proposed food supply and food material storage programmes: procuring, processing, preserving and storing food to keep affordable food available to BPL families worldwide. How donors and sponsors can help.",
  alternates: { canonical: "/projects/food-security" },
};

/** From the two proposals: "Food supply Programme" and "Food Material Storage Programme". */
const programmes = [
  {
    name: "Food supply programme",
    objective:
      "To establish a large-scale processed food preservation and storage network, to support affordable food distribution to Below Poverty Line (BPL) families worldwide.",
    text: "A proposed five-year food security initiative, supported by international donors, philanthropic organisations, CSR foundations and private-sector partners. The proposed selling price is ₹24 (Except Transport and Taxes) per food packet, subject to product specifications and cost feasibility for BPL families.",
  },
  {
    name: "Food material storage programme",
    objective:
      "To establish a large-scale food raw-material procurement, processing, preservation and storage network, to support affordable food distribution to Below Poverty Line (BPL) families worldwide.",
    text: "The programme aims to procure agricultural products in bulk, establish modern food-material storage warehouses, develop processing facilities and keep enough stock for continuous production and distribution.",
  },
];

const products = [...foodProducts, "Other items that last for a long time"];

const storage: [string, string][] = [
  ["Agricultural grains", "Rice, wheat, millets and other grains"],
  ["Herbal ingredients", "Tea, coffee and selected herbs"],
  ["Fruit materials", "Fresh and dehydrated fruits"],
  ["Vegetable materials", "Fresh, dried and preserved vegetables"],
  ["Milk ingredients", "Goat milk powder and other approved milk ingredients"],
  ["Natural sweeteners", "Stevia and other ingredients"],
  ["Food processing materials", "Salt, spices and jackfruit powder"],
  ["Packaging materials", "Sachets, pouches, jars and cartons"],
];

const dals = [
  "Whole green gram (moong)",
  "Bengal gram (chana)",
  "Whole masoor",
  "Whole pigeon pea (tur or arhar)",
  "Whole urad",
  "Pinto beans",
  "Navy beans",
  "Great Northern beans",
  "Butter beans (lima beans)",
  "Black-eyed peas",
  "Lentils and split peas",
  "Kidney beans",
  "Adzuki beans",
  "Soy beans",
  "Garbanzo beans",
  "Split peas",
  "Cranberry beans",
  "Black beans",
];

const facilities = [
  "Central procurement and bulk storage warehouses",
  "Climate-controlled food ingredient warehouses",
  "Cold storage for perishable agricultural products",
  "Dehydrated food-material storage facilities",
  "Finished-product warehouses",
  "Regional and international distribution centres",
];

const plan = [
  "Direct procurement from farmers and agricultural cooperatives",
  "Long-term contracts with food ingredient suppliers",
  "Bulk purchasing during harvesting seasons",
  "Scientific drying and dehydration",
  "Moisture-controlled and pest-controlled warehouses",
  "Temperature-controlled storage where necessary",
  "First-Expiry-First-Out (FEFO) inventory management",
  "Periodic quality testing and stock audits",
];

const components: [string, string][] = [
  ["Land and infrastructure", "Warehouse land and construction"],
  ["Storage facilities", "Food-grade warehouses and silos"],
  ["Cold storage", "Perishable food materials"],
  ["Raw-material procurement", "Supply programme"],
  ["Food processing machinery", "Drying, grinding, mixing and preservation"],
  ["Packaging machinery", "Automated packing and labelling"],
  ["Quality control laboratory", "Food safety and testing"],
  ["Transportation", "Procurement and distribution"],
  ["Digital inventory system", "Stock management and traceability"],
  ["Emergency food reserve", "Humanitarian food assistance"],
];

const impact = [
  "Improve access to food and food materials for economically disadvantaged families",
  "Establish long-term food security reserves",
  "Support farmers through organised procurement",
  "Reduce agricultural wastage through preservation",
  "Generate employment in food processing and warehousing",
  "Develop an affordable food distribution network",
  "Support emergency food relief during natural disasters and humanitarian crises",
];

export default function FoodSecurityPage() {
  return (
    <>
      <PageHero
        title="Global Food Security Mission"
        intro="To ensure that safe, nutritious and affordable food is always available to economically disadvantaged (BPL) families worldwide. We propose to procure, preserve, store and distribute food on a large scale, with the help of donors and sponsors."
        image="/images/site/crop-rice.jpg"
        alt="A green rice paddy field with young rice plants, and hills in the mist behind"
      >
        <ButtonLink href="#donors">How donors can help</ButtonLink>
        <ButtonLink href="/projects/food" variant="outline">See Food &amp; Foods</ButtonLink>
      </PageHero>

      <section className="container-x pb-16 md:pb-20">
        <p className="display max-w-[30ch] text-[clamp(1.8rem,3.4vw,2.8rem)] text-leaf">
          No economically disadvantaged family should go hungry because affordable food is unavailable.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.name} className="rounded-[2rem] bg-paper-2 p-7 ring-1 ring-line md:p-10">
              <h2 className="display text-[clamp(2rem,3.4vw,2.8rem)] text-forest">{p.name}</h2>
              <p className="mt-4 text-lg font-semibold text-forest">{p.objective}</p>
              <p className="mt-3 text-stone">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-x grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)]">Proposed food products</h2>
            <p className="mt-4 max-w-[46ch] text-lg text-paper/80">
              The food supply programme will start with these products, at a proposed ₹24 (Except Transport and Taxes) a packet.
            </p>
            <ol className="mt-8 space-y-3">
              {products.map((p, i) => (
                <li key={p} className="grid grid-cols-[2rem_1fr] text-lg">
                  <span className="display text-2xl text-lime">{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)]">What we will store</h2>
            <div className="mt-8 overflow-x-auto rounded-[1.5rem] border border-paper/15">
              <table className="w-full min-w-[28rem] text-left">
                <caption className="sr-only">Storage categories and their materials</caption>
                <thead className="border-b border-paper/15 text-sm text-paper/65">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-medium">Storage category</th>
                    <th scope="col" className="px-5 py-3 font-medium">Materials</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper/10">
                  {storage.map(([c, m]) => (
                    <tr key={c}>
                      <th scope="row" className="px-5 py-3.5 font-semibold text-lime">{c}</th>
                      <td className="px-5 py-3.5">{m}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Other items: dals</h2>
        <ol className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {dals.map((d, i) => (
            <li key={d} className="grid grid-cols-[2.25rem_1fr] border-b border-line py-2 text-lg text-forest">
              <span className="text-stone">{i + 1}.</span>
              {d}
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-water">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-forest">Proposed storage facilities</h2>
            <ul className="mt-8 space-y-3">
              {facilities.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl bg-paper-2 p-4 text-lg text-forest">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-forest">Food security plan</h2>
            <p className="mt-4 text-lg text-stone">
              The programme will keep enough raw materials and finished goods to support planned operations. The storage
              and procurement plan includes:
            </p>
            <ul className="mt-6 space-y-3">
              {plan.map((f) => (
                <li key={f} className="flex gap-3 text-lg text-forest">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="donors" className="scroll-mt-28 container-x py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Financial assistance requested</h2>
            <p className="mt-5 max-w-[48ch] text-lg text-stone">
              We invite international donors, corporate sponsors, charitable foundations and institutional partners to
              contribute towards these parts of the project.
            </p>
            <h3 className="mt-10 text-xl font-semibold text-forest">Expected social impact</h3>
            <ul className="mt-4 space-y-2.5">
              {impact.map((t) => (
                <li key={t} className="flex gap-3 text-stone">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-x-auto rounded-[1.5rem] border border-line bg-paper-2">
            <table className="w-full min-w-[28rem] text-left">
              <caption className="sr-only">Project components and their purpose</caption>
              <thead className="border-b border-line text-sm text-stone">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Project component</th>
                  <th scope="col" className="px-5 py-3 font-medium">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {components.map(([c, p]) => (
                  <tr key={c}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-forest">{c}</th>
                    <td className="px-5 py-3.5 text-stone">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16 rounded-[2rem] bg-forest p-8 text-paper md:p-14">
          <h2 className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-lime">Appeal to donors and sponsors</h2>
          <p className="mt-5 max-w-[60ch] text-lg text-paper/85">
            Your contribution will help establish the infrastructure needed to procure, preserve and distribute essential
            food on a large scale. Our vision is a sustainable food security system that makes affordable food accessible
            to economically disadvantaged families, whatever the borders, and stops wastage.
          </p>
          <p className="mt-4 max-w-[60ch] text-lg font-semibold">
            Together, we can turn food security from temporary help into a lasting global programme.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/donate" variant="light">Donate</ButtonLink>
            <ButtonLink href={waLink("Hello, I would like to support the Global Food Security Mission as a donor or sponsor.")} variant="outline-light">
              Talk to us about sponsoring
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
