"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { photo, img } from "@/lib/site";

type Chip = { name: string; badge: string; pos: string };

// Mirrors the Maliakkal brand card: the cross in the centre, the ventures around it.
const chips: Chip[] = [
  // Left chips share a right edge, right chips share a left edge, and each
  // pair shares a vertical centre, so chips of different sizes still line up.
  { name: "Food Mall", badge: "24", pos: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
  { name: "One Nation One Price", badge: "24", pos: "right-[60%] top-[17%] -translate-y-1/2" },
  { name: "Maliakkal Foundation", badge: "DG", pos: "left-[60%] top-[17%] -translate-y-1/2" },
  { name: "Agri Mall", badge: "24", pos: "right-[60%] top-[84%] -translate-y-1/2" },
  { name: "Maliakkal International Group", badge: "Pvt. Ltd", pos: "left-[60%] top-[84%] -translate-y-1/2" },
];

export function HeroCross() {
  const reduce = useReducedMotion();
  const ease = [0.2, 0.7, 0.1, 1] as const;

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative mx-auto aspect-[300/380] w-full max-w-[18.5rem] sm:max-w-[24rem] md:max-w-none">
        {/* saffron cross offset behind the photo */}
        <motion.div
          aria-hidden
          className="mask-cross absolute inset-0 translate-x-3 translate-y-3 bg-saffron"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
        />
        <motion.div
          className="mask-cross absolute inset-0 overflow-hidden"
          initial={reduce ? false : { clipPath: "inset(50% 50% 50% 50%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.1, ease }}
        >
          <Image
            src={img(photo("1574943320219-553eb213f72d"), 1100)}
            alt="A farmer ploughing a flooded paddy field with a tractor while bullocks wait at the edge"
            fill
            priority
            sizes="(min-width: 1024px) 34rem, 90vw"
            className="object-cover object-[58%_50%]"
          />
        </motion.div>

        <motion.p
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 font-script text-[clamp(1.6rem,4vw,2.4rem)] whitespace-nowrap text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          Praise the Lord
        </motion.p>

        <ul className="hidden md:block lg:max-xl:hidden" aria-label="Our ventures">
          {chips.map((c, i) => (
            <motion.li
              key={c.name}
              className={`absolute w-max ${c.pos}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.12, ease }}
            >
              <div className="bob" style={{ animationDelay: `${1.6 + i * 0.7}s` }}>
                <VentureChip name={c.name} badge={c.badge} />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Phones and the 1024–1279px range: an even grid instead of floating chips. */}
      <ul className="mt-8 grid grid-cols-2 gap-2.5 md:hidden lg:max-xl:grid" aria-label="Our ventures">
        {tileOrder.map((c, i) => (
          <li key={c.name} className={i === tileOrder.length - 1 ? "col-span-2" : ""}>
            <VentureTile name={c.name} badge={c.badge} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Pairs that read well side by side; the long name gets a full row.
const tileOrder = [chips[0], chips[3], chips[1], chips[2], chips[4]];

function VentureTile({ name, badge }: { name: string; badge: string }) {
  return (
    <span className="flex h-full items-center justify-between gap-2 rounded-2xl border border-forest/10 bg-paper-2 py-2.5 pr-2.5 pl-3.5 text-forest shadow-[0_10px_24px_-16px_rgba(19,58,42,0.45)]">
      <span className="text-[0.9rem] leading-tight font-semibold">{name}</span>
      <span className="display shrink-0 rounded-full bg-leaf px-2.5 py-1 text-sm leading-none whitespace-nowrap text-white">{badge}</span>
    </span>
  );
}

function VentureChip({ name, badge }: { name: string; badge: string }) {
  return (
    <span className="inline-flex items-stretch overflow-hidden rounded-full border border-forest/10 bg-paper-2 text-forest shadow-[0_10px_30px_-12px_rgba(19,58,42,0.35)]">
      <span className="flex max-w-[11rem] items-center px-4 py-2 text-[0.92rem] leading-tight font-semibold">{name}</span>
      <span className="display grid w-12 shrink-0 place-items-center bg-leaf px-1 text-center text-base leading-none text-white">{badge}</span>
    </span>
  );
}
