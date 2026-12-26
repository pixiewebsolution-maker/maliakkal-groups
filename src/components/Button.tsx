import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "donate" | "outline" | "light" | "outline-light";

const shape = "inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full px-6 py-3 text-center text-[0.98rem] font-semibold";

const styles: Record<Variant, string> = {
  primary: "bg-forest text-paper hover:bg-leaf",
  donate: "bg-saffron text-white hover:bg-saffron-2",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-paper",
  light: "bg-paper text-forest hover:bg-lime",
  "outline-light": "border-2 border-paper/70 text-paper hover:bg-paper hover:text-forest",
};

/** Every button starts with "Click here -", as the client asked. With `plain`, the label already says "click here" itself, so the prefix is left off. */
const CLICK_HERE = <span className="whitespace-nowrap">Click here -</span>;

/** Looks like the main button, for use inside a card that is already one big link. The card needs the `group` class. */
export function ButtonLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`${shape} w-fit bg-forest text-paper transition-colors duration-300 group-hover:bg-leaf ${className}`}>
      {CLICK_HERE}
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  plain = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  plain?: boolean;
}) {
  const cls = `${shape} transition-[background-color,color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgb(19_58_42/0.6)] active:translate-y-0 ${styles[variant]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {plain ? null : CLICK_HERE}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {plain ? null : CLICK_HERE}
      {children}
    </Link>
  );
}
