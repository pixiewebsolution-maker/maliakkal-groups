import Link from "next/link";
import { logoData as L } from "./logo-data";

/**
 * The Maliakkal Groups mark: a cross of three leaves and a water drop around a
 * saffron centre. Faith, food and farming, clean water, and one shared heart.
 * Source artwork lives in public/brand/.
 */

type Tone = "dark" | "light";

// `shine` is the small highlight in the water drop, in the colour of the
// background the logo usually sits on.
const colours: Record<Tone, { arm: string; ink: string; sub: string; shine: string }> = {
  dark: { arm: "#133a2a", ink: "#133a2a", sub: "#2f8a4c", shine: "#eef0e4" },
  light: { arm: "#b8db7a", ink: "#eef0e4", sub: "#b8db7a", shine: "#133a2a" },
};

// Drawn without masks or ids, so any number of copies can share a page.
function MarkShapes({ tone }: { tone: Tone }) {
  const c = colours[tone];
  return (
    <>
      <g fill={c.arm}>
        {L.arms.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path d={L.highlight} fill="none" stroke={c.shine} strokeWidth={L.highlightWidth} strokeLinecap="round" />
      <circle cx={L.centre.cx} cy={L.centre.cy} r={L.centre.r} fill="#f26b1d" />
    </>
  );
}

/** The mark on its own, for icons, separators and decoration. */
export function LogoMark({ tone = "dark", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 100 104" aria-hidden="true" className={className}>
      <MarkShapes tone={tone} />
    </svg>
  );
}

/** Full horizontal logo, linking home. */
export function Logo({ tone = "dark", className = "h-[3.2rem]" }: { tone?: Tone; className?: string }) {
  const c = colours[tone];
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Maliakkal Groups, home">
      <svg viewBox={L.viewBox} role="img" aria-label="Maliakkal Groups" className={`w-auto ${className}`}>
        <g transform={L.markTransform}>
          <MarkShapes tone={tone} />
        </g>
        <path fill={c.ink} transform={L.name.transform} d={L.name.d} />
        <path fill={c.sub} transform={L.groups.transform} d={L.groups.d} />
      </svg>
    </Link>
  );
}
