import { CrossMark } from "./Logo";

/** Slow moving strip of words with the orange cross from the brand card between them. Pauses on hover. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label}>
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="display px-6 text-[clamp(1.8rem,3.4vw,2.8rem)] whitespace-nowrap text-paper md:px-9">{t}</span>
          <CrossMark className="h-6 w-6 shrink-0" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden bg-forest py-5 md:py-7">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
