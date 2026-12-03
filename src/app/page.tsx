import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { BrandCard } from "@/components/Logo";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Marquee } from "@/components/Marquee";
import { CountUp } from "@/components/CountUp";
import { divisions, eGenerator, homeFaqs, photo, registrations, sectors, site, waLink, waterGenerator, img } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-10 pt-8 pb-14 md:gap-14 md:pt-14 md:pb-20 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-28">
        <div>
          <h1 className="rise display text-[clamp(3.1rem,7vw,6.4rem)] text-forest">
            Together for a sustainable and equitable future
          </h1>
          <p className="rise-1 mt-7 max-w-[50ch] text-lg text-stone">
            Maliakkal Groups brings renewable energy, drinking water from the air and good food under one roof, so
            the people who need these most can reach them at a fair price.
          </p>
          <div className="rise-2 mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/divisions">See our divisions</ButtonLink>
            <ButtonLink href="/donate" variant="donate">Donate</ButtonLink>
          </div>
          <p className="rise-3 mt-9 text-[0.98rem] text-stone">
            Call or WhatsApp us any time on{" "}
            <a href={site.phoneHref} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
              {site.phone}
            </a>
          </p>
        </div>
        <div className="rise-2 relative mx-auto w-full max-w-[36rem]">
          <div aria-hidden className="absolute inset-x-[8%] top-[12%] bottom-0 -z-10 rounded-[2rem] bg-leaf/15 blur-2xl" />
          <BrandCard priority sizes="(min-width: 1024px) 36rem, 92vw" className="h-auto w-full drop-shadow-[0_24px_40px_rgb(19_58_42/0.22)]" />
        </div>
      </section>

      <Marquee
        label="Our divisions"
        items={["Food & Agri Mall 24", "One Nation One Price 24", "Maliakkal Foundation", "Maliakkal International Group"]}
      />

      {/* Who we are */}
      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-auto">
            <Image src={img(photo("1469571486292-0ba58a3f068b"))} alt="Many hands held together, painted red in the shape of a heart" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Who we are</h2>
            <p data-reveal className="mt-6 max-w-[58ch] text-lg">
              We serve the community that truly deserves it. Our work covers renewable energy, drinking water from
              the air, and ready-to-eat and ready-to-cook food, in India and abroad, with one aim: a better
              livelihood for common people.
            </p>
            <p data-reveal className="mt-4 max-w-[58ch] text-stone">
              From our office in Mala, Thrissur, four divisions share the work. Each one runs on its own, and every
              rupee and every product is accounted for to the same standard.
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

      {/* Water projects */}
      <section className="bg-water">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="display max-w-[13ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Our water projects</h2>
            <ButtonLink href="/projects" variant="outline">All current projects</ButtonLink>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <article data-reveal className="shadow-card overflow-hidden rounded-[2rem] bg-paper-2">
              <div data-reveal="zoom" className="relative aspect-[16/9]">
                <Image src="/images/site/water-splash.jpg" alt="Clear water splashing against a blue background" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-10">
                <h3 className="display text-4xl text-forest">Fresh and Alkaline Water Project from Air</h3>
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
              <div className="relative mx-4 mt-auto mb-4 flex flex-col overflow-hidden rounded-[1.5rem] bg-[#cde6f6] md:mx-6 md:mb-6">
                <div className="relative aspect-[949/594]">
                  <Image
                    src="/images/site/water-generator.jpg"
                    alt="Three AWG Water machines: 1000, 500 and 100 litres a day"
                    fill
                    sizes="(min-width: 1024px) 35vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 pt-2">
                  <ButtonLink href="/projects/water#generator">See the models</ButtonLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* E-Generator */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card grid overflow-hidden rounded-[2rem] bg-paper-2 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal="zoom" className="relative min-h-[18rem] lg:min-h-full">
            <Image src={img(photo("1589276534126-adef63a95e05"))} alt="Solar panels in a field beside battery storage units" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="p-7 md:p-12">
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">iBOI E‑Generator</h2>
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
              <ButtonLink href={waLink("Hello, I would like a quote for the iBOI E-Generator.")} variant="outline">Ask for a quote</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Where our work reaches</h2>
            <p className="max-w-[50ch] text-paper/75 lg:justify-self-end">
              Four ventures that shape a family&apos;s daily life. We run each of them directly, through our own
              plants, outlets and vendors.
            </p>
          </div>
          <ul data-reveal-stagger className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <li key={s.name}>
                <Link href={s.href} className="group block">
                  <div data-reveal="zoom" className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                    <Image src={img(s.image, 800)} alt={s.alt} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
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
        </div>
      </section>

      {/* Leadership */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card rounded-[2rem] bg-paper-2 p-8 md:p-14">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Mala Johnson</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">Chairman of the Trust</p>
            <p data-reveal className="mt-5 max-w-[60ch] text-stone">
              Mala Johnson leads the Trust and the group&apos;s charitable work, directing donations and the
              group&apos;s resources to families who need safe drinking water, fair food prices and care.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about">Meet the group</ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline">Call {site.phone}</ButtonLink>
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
              Join the Advisory Board, or register as a vendor or FPO and supply us through our tenders.
            </p>
            <ol data-reveal-stagger className="mt-10 space-y-6">
              {[
                ["Choose your registration", "Pick the role that fits you from the list."],
                ["Pay the registration fee", "Online by card, UPI or net banking, or by bank transfer."],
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
            {registrations.map((r) => (
              <li key={r.name} className="lift rounded-[1.5rem] border border-line bg-paper-2 p-7 hover:border-leaf/50">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display text-3xl text-forest">{r.name}</h3>
                  <p className="display text-3xl text-leaf">{r.fee}</p>
                </div>
                <p data-reveal className="mt-3 max-w-[52ch] text-stone">{r.text}</p>
                <p className="mt-2 text-sm text-stone/80">{r.note}</p>
              </li>
            ))}
            <li className="pt-2">
              <ButtonLink href="/registration-portal">Register now</ButtonLink>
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
            <div data-reveal className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[48ch] text-lg text-paper/85">
                Your gift funds safe drinking water, fair food and care for families who need it. Donations are tax exempt
                under Section 80G.
              </p>
              <ButtonLink href="/donate" variant="donate" className="shrink-0 px-8 py-4 text-lg">Donate now</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
