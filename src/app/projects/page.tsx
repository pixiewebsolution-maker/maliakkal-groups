import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Current projects",
  description: "Our current projects: the Fresh Water Project, the Alkaline Water Project and the Water Filter Plant.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container-x pt-10 pb-12 md:pt-16">
        <h1 className="rise display max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] text-forest">Current projects</h1>
        <p className="rise-1 mt-6 max-w-[58ch] text-lg text-stone">
          Safe drinking water is where we started. Each project creates local jobs while it brings clean water closer
          to the families who need it.
        </p>
      </section>

      <section className="container-x pb-24">
        <ul data-reveal-stagger className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.name} className={i === 0 ? "md:col-span-2" : ""}>
              <Link href={p.href} className="lift group block overflow-hidden rounded-[2rem] bg-paper-2 transition-colors hover:bg-water">
                <div className={`relative ${i === 0 ? "aspect-[16/9]" : "aspect-[4/3] md:aspect-[16/9]"}`}>
                  <Image
                    src={img(p.image, 1400)}
                    alt={p.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className={`transition-transform duration-700 ease-out group-hover:scale-105 ${"fit" in p && p.fit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`}
                  />
                </div>
                <div className="p-7 md:p-9">
                  <h2 data-reveal className="display text-4xl text-forest group-hover:text-leaf">{p.name}</h2>
                  <p data-reveal className="mt-3 max-w-[48ch] text-stone">{p.short}</p>
                  <p className="mt-5 font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
                    Read about this project
                  </p>
                </div>
              </Link>
            </li>
          ))}
          <li className="shadow-card flex flex-col justify-end rounded-[2rem] bg-forest p-7 text-paper md:col-span-2 md:p-9">
            <h2 data-reveal className="display text-4xl">Want to join a project?</h2>
            <p data-reveal className="mt-3 max-w-[52ch] text-paper/75">
              Register as a water producer, distributor or retailer, or ask us about bringing a filter plant to your
              building.
            </p>
            <Link href="/registration-portal" className="mt-6 inline-flex w-fit rounded-full bg-paper px-6 py-3 font-semibold text-forest hover:bg-lime">
              See registrations
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
