import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { LogoMark } from "./Logo";

const benefits = [
  "See your registrations and their status",
  "Book and track service visits",
  "Get the documents meant for you",
];

/** Two-panel layout shared by the log in and register pages. */
export function AuthShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="container-x py-10 md:py-16">
      <div className="shadow-card rise grid overflow-hidden rounded-[2rem] border border-line bg-paper-2 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative isolate overflow-hidden bg-forest p-8 text-paper md:p-12">
          <LogoMark tone="light" className="absolute -right-14 -bottom-16 -z-10 h-80 w-80 opacity-10" />
          <h1 className="display text-[clamp(2.8rem,6vw,4.8rem)]">{title}</h1>
          <p className="mt-5 max-w-[40ch] text-lg text-paper/80">{intro}</p>
          <div className="hidden lg:block">
          <p className="mt-10 font-semibold text-lime">With an account you can</p>
          <ul className="mt-4 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-paper/85">
                <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-10 font-script text-2xl text-lime">Praise the Lord</p>
          </div>
        </div>
        <div className="p-8 md:p-12">
          <p className="mb-8 rounded-2xl bg-water px-5 py-4 text-forest">
            Online accounts open soon. You can fill this in, but nothing will be saved yet.
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
