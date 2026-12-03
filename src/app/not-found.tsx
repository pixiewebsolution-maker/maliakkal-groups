import { ButtonLink } from "@/components/Button";
import { BrandCard } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <BrandCard decorative sizes="192px" className="h-auto w-48" />
      <h1 className="display mt-8 text-[clamp(3rem,8vw,6rem)] text-forest">Page not found</h1>
      <p className="mt-5 max-w-[50ch] text-lg text-stone">
        This page has moved or no longer exists. Old Boss of India links now live on the Maliakkal Groups site, so
        start from the home page or contact us.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
      </div>
    </section>
  );
}
