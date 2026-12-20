import Image from "next/image";

/** The small Mala Johnson logo, cut from the brand card. */
export function MalaJohnsonLogo({ className = "w-60" }: { className?: string }) {
  return (
    <Image
      src="/images/site/mala-johnson-logo.png"
      width={488}
      height={162}
      alt="Mala Johnson, DG, Maliakkal Foundation"
      sizes="16rem"
      className={`h-auto ${className}`}
    />
  );
}
