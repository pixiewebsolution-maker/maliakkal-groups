import Image from "next/image";
import Link from "next/link";

/**
 * The Maliakkal brand card is the logo. Its master is assets/images/brand-card.png
 * (the original logo, assets/brand/original-logo.png, with the white around it cut away);
 * scripts/optimize-images.mjs builds the sizes the site serves.
 */
export const brandCard = {
  src: "/images/brand-card.png",
  width: 1357,
  height: 889,
  alt: "Maliakkal Groups brand card: Food Mall 24, One Nation One Price 24, Agri Mall 24, Mala Johnson, DG of the Maliakkal Foundation, and Maliakkal International Group Pvt. Ltd, with the phone number +91 73 73 831 831, maliakkalgroup.com and helpworldwide24@gmail.com",
};

/** The brand card at any size. Set the size with className, for example "w-full h-auto". */
export function BrandCard({
  className = "",
  sizes = "(min-width: 1024px) 34rem, 90vw",
  priority = false,
  decorative = false,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src={brandCard.src}
      width={brandCard.width}
      height={brandCard.height}
      alt={decorative ? "" : brandCard.alt}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

/** The logo in the header and footer, linking home. */
export function Logo({ className = "h-[3.6rem] w-auto", sizes = "96px" }: { className?: string; sizes?: string }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Maliakkal Groups, home">
      <BrandCard decorative priority sizes={sizes} className={className} />
    </Link>
  );
}

/** The orange cross from the brand card, used as a small separator. */
export function CrossMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path
        fill="#f26b1d"
        d="M43 14h14a5 5 0 0 1 5 5v14h14a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H62v24a5 5 0 0 1-5 5H43a5 5 0 0 1-5-5V57H24a5 5 0 0 1-5-5V38a5 5 0 0 1 5-5h14V19a5 5 0 0 1 5-5z"
      />
    </svg>
  );
}
