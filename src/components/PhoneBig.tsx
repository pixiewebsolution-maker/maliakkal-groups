import { site } from "@/lib/site";

/** The phone number, large and bold, spaced as +91  73 73    831 831. Tapping it calls. */
export function PhoneBig({
  className = "",
  label = "Call or WhatsApp",
  light = false,
  size = "lg",
}: {
  className?: string;
  label?: string;
  light?: boolean;
  size?: "lg" | "md";
}) {
  return (
    <div className={className}>
      <p className={light ? "text-paper/75" : "text-stone"}>{label}</p>
      <a
        href={site.phoneHref}
        aria-label="Call +91 73 73 831 831"
        className={`display mt-2 inline-block tracking-wide whitespace-nowrap ${size === "lg" ? "text-[clamp(2.2rem,4vw,3rem)]" : "text-[1.9rem]"} ${light ? "text-lime hover:text-paper" : "text-forest hover:text-leaf"}`}
      >
        +91<span className="ml-[0.45em]">73 73</span>
        <span className="ml-[0.9em]">831 831</span>
      </a>
    </div>
  );
}
