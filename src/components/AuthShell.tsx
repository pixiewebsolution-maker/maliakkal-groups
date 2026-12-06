import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { REPLY_DAYS } from "@/lib/portal";

const benefits = [
  "Register as a vendor once, with your documents",
  "Apply for open tenders for Food (Ready to Eat & Drink), Foods (Ready to Cook) raw materials, and other project needs",
  "Follow every application and message in one place",
  `Hear back from our team within ${REPLY_DAYS} days`,
];

/** Two-panel layout shared by the log in, sign up and password pages. */
export function AuthShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="container-x py-10 md:py-16">
      <div className="shadow-card rise grid overflow-hidden rounded-[2rem] border border-line bg-paper-2 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative isolate overflow-hidden bg-forest p-8 text-paper md:p-12">
          <h1 className="display text-[clamp(2.8rem,6vw,4.8rem)]">{title}</h1>
          <p className="mt-5 max-w-[40ch] text-lg text-paper/80">{intro}</p>
          <div className="hidden lg:block">
            <p className="mt-10 font-semibold text-lime">The tender portal lets you</p>
            <ul className="mt-4 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 text-paper/85">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="p-8 md:p-12">{children}</div>
      </div>
    </section>
  );
}
