import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { HeroCross } from "@/components/HeroCross";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Marquee } from "@/components/Marquee";
import { CountUp } from "@/components/CountUp";
import { divisions, filterFeatures, homeFaqs, photo, registrations, sectors, site, waLink, img } from "@/lib/site";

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
            Maliakkal Groups brings food, farming, clean water, healthcare and fair trade under one roof, so the
            people who need these services most can reach them at a fair price.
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
        <HeroCross />
      </section>

      <Marquee
        label="Our ventures"
        items={["Food Mall 24", "Agri Mall 24", "One Nation One Price 24", "Maliakkal Foundation", "Maliakkal International Group"]}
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
              We serve the community that truly deserves it. Our work covers healthcare, agriculture, tourism,
              infrastructure, renewable energy and natural resources, in India and abroad, with one aim: a better
              livelihood for common people.
            </p>
            <p data-reveal className="mt-4 max-w-[58ch] text-stone">
              From our office in Mala, Thrissur, five ventures share the work. Each one runs on its own, and every
              rupee and every product is accounted for to the same standard.
            </p>
            <dl data-reveal-stagger className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {[
                [String(site.founded), "Serving since"],
                ["6", "Sectors we work in"],
                ["24×7", "Customer care"],
                ["80G", "Tax-exempt donations"],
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
          <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Five ventures, one purpose</h2>
          <p className="max-w-[44ch] text-stone">
            Each venture answers one everyday need. Together they make food, farming and fair trade work for ordinary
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
            <h2 data-reveal className="display max-w-[13ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Clean water, close to home</h2>
            <ButtonLink href="/projects" variant="outline">All current projects</ButtonLink>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <article data-reveal className="shadow-card overflow-hidden rounded-[2rem] bg-paper-2">
              <div data-reveal="zoom" className="relative aspect-[16/9]">
                <Image src="/images/site/water-splash.jpg" alt="Clear water splashing against a blue background" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-10">
                <h3 className="display text-4xl text-forest">Fresh and Alkaline Water Project</h3>
                <p data-reveal className="mt-4 max-w-[56ch] text-stone">
                  Rain runoff is collected in harvest ponds, treated and bottled by local people we train. Families
                  earn a steady income, waterborne illness falls, and less runoff reaches our lakes and seas.
                </p>
                <ul data-reveal-stagger className="mt-6 grid gap-2 sm:grid-cols-2">
                  {["Steady jobs for many households", "Relief from waterborne disease", "Clean drinking water for all", "Growth for the whole region"].map((t) => (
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
                <h3 className="display text-4xl">Water Filter Plant</h3>
                <p className="mt-4 text-paper/75">
                  Indigenously developed for homes, hospitals, hotels and hostels. It clears muddy, coloured and
                  foul-smelling water without power or chemicals.
                </p>
                <p className="mt-8 flex items-baseline gap-3">
                  <CountUp to={900} className="display text-7xl text-lime" />
                  <span className="text-paper/75">litres an hour</span>
                </p>
                <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
                  {filterFeatures.slice(0, 5).map((f) => (
                    <li key={f} className="rounded-full border border-paper/20 px-3.5 py-1.5 text-sm">{f}</li>
                  ))}
                </ul>
              </div>
              <div className="relative mx-4 mt-auto mb-4 flex flex-col overflow-hidden rounded-[1.5rem] bg-white md:mx-6 md:mb-6 lg:flex-1">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[16rem] lg:flex-1">
                  <Image
                    src="/images/site/water-filter-plant.jpg"
                    alt="The iBOI Water Filter Plant: two steel filter columns with pipes and valves"
                    fill
                    sizes="(min-width: 1024px) 35vw, 90vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-5 pt-0">
                  <ButtonLink href="/projects/water-filter-plant">See the filter plant</ButtonLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Where our work reaches</h2>
            <p className="max-w-[50ch] text-paper/75 lg:justify-self-end">
              Six sectors that shape a family&apos;s daily life. We work in each of them directly, through our own
              plants, outlets and partners.
            </p>
          </div>
          <ul data-reveal-stagger className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <li key={s.name} className="group">
                <div data-reveal="zoom" className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image src={img(s.image, 800)} alt={s.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <h3 className="display mt-5 text-3xl text-lime">{s.name}</h3>
                <p className="mt-2 max-w-[38ch] text-paper/75">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="container-x py-20 md:py-28">
        <div className="shadow-card grid items-center gap-12 rounded-[2rem] bg-paper-2 p-8 md:grid-cols-[auto_1fr] md:p-14 lg:gap-16">
          <div data-reveal="zoom" className="relative mx-auto">
            <div data-reveal="zoom" className="relative h-44 w-44 overflow-hidden rounded-full ring-8 ring-leaf/15 md:h-56 md:w-56">
              <Image src="/images/mala-johnson-portrait.jpg" alt="Portrait of Mala Johnson" fill sizes="224px" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="font-script text-3xl text-saffron">Praise the Lord</p>
            <h2 data-reveal className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] text-forest">Mala Johnson</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">Director General, Maliakkal Foundation</p>
            <p data-reveal className="mt-5 max-w-[60ch] text-stone">
              Mala Johnson leads the Foundation and the group&apos;s charitable work, directing donations and the
              group&apos;s resources to families who need clean water, fair food prices and care.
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
              Join the advisory board, produce or sell water, or run a Janamithra outlet in your town.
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
                Your gift funds clean water, fair food and care for families who need it. Donations are tax exempt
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
