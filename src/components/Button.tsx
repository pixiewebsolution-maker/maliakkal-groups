import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "donate" | "outline" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  primary: "bg-forest text-paper hover:bg-leaf",
  donate: "bg-saffron text-white hover:bg-saffron-2",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-paper",
  light: "bg-paper text-forest hover:bg-lime",
  "outline-light": "border-2 border-paper/70 text-paper hover:bg-paper hover:text-forest",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.98rem] font-semibold transition-[background-color,color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgb(19_58_42/0.6)] active:translate-y-0 ${styles[variant]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
