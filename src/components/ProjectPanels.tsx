import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "./Button";
import { eGenerator, waterGenerator } from "@/lib/site";

/** The E-Generator, shown on the Power tender page. */
export function EGeneratorPanel() {
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-paper-2 ring-1 ring-line">
      <div className="grid grid-cols-2">
        <div className="relative aspect-[4/3] bg-white">
          <Image src={eGenerator.image} alt={eGenerator.alt} fill sizes="(min-width: 1024px) 18rem, 50vw" className="object-contain p-4" />
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/site/power-wind-solar.webp"
            alt="A row of small vertical wind turbines under a frame of solar panels on a rooftop"
            fill
            sizes="(min-width: 1024px) 18rem, 50vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="p-6 md:p-8">
        <h3 className="display text-[clamp(1.9rem,3vw,2.6rem)] text-forest">E‑Generator</h3>
        <p className="mt-1 font-semibold text-leaf">power.maliakkalgroup.com · {eGenerator.range} available</p>
        <p className="mt-3 text-stone">
          A silent, battery-powered generator that replaces diesel. It takes over the moment the power goes, makes no
          fumes or noise, and charges from the grid or from solar panels. {eGenerator.runningCost}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
          {eGenerator.facts.slice(0, 2).map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-snug text-stone">{l}</dt>
              <dd className="display text-3xl text-forest">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6">
          <ButtonLink href="/projects/e-generator" variant="outline">About the E-Generator</ButtonLink>
        </div>
      </div>
    </div>
  );
}

/** The AWG Water project, shown on the Water tender page: the 100 litres a day machine. */
export function WaterPanel() {
  const m = waterGenerator.models.find((x) => x.litres === 100)!;
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-paper-2 ring-1 ring-line">
      <div className="relative aspect-[949/594] bg-white">
        <Image
          src="/images/site/water-generator.jpg"
          alt="AWG Water machines of 1000, 500 and 100 litres a day"
          fill
          sizes="(min-width: 1024px) 36rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="display text-[clamp(1.9rem,3vw,2.6rem)] text-forest">
          AWG Water <span className="text-[0.6em] whitespace-nowrap text-leaf">(Water from Air)</span>
        </h3>
        <p className="mt-1 font-semibold text-leaf">water.maliakkalgroup.com · {m.name}: {m.litres} litres a day</p>
        <p className="mt-3 text-stone">
          AWG Water and water from air are the same thing: our machines use <strong className="text-forest">atmospheric water generation</strong>.
          They draw in air, cool it until its moisture turns into water, then filter and treat it. No well, river or
          pipeline is needed. Local people we train make the water alkaline and bottle it, so families earn a steady income.
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {[
            [`${m.litres} litres`, "of water a day"],
            [m.power, "power use"],
            [m.supply, "power supply"],
            [m.weight, "weight"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-snug text-stone">{l}</dt>
              <dd className="font-semibold text-forest">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {["Steady jobs for many households", "Relief from waterborne disease", "Safe drinking water for all", "Growth for the whole region"].map((t) => (
            <li key={t} className="flex gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/projects/water" variant="outline">About the water project</ButtonLink>
          <ButtonLink href="/assets/water-project-brochure.pdf" variant="outline" external>Project report</ButtonLink>
        </div>
      </div>
    </div>
  );
}
