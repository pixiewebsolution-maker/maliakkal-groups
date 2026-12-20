import type { Metadata } from "next";
import { SignUpForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { RedirectIfSignedIn } from "@/components/VendorButtons";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create your account on the Maliakkal Groups tender portal.",
  alternates: { canonical: "/register" },
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      intro="Start here, then complete your vendor registration: your organisation or Farmer Producer Organisation (FPO), team, qualification, two referees and documents."
    >
      <RedirectIfSignedIn />
      <SignUpForm />
    </AuthShell>
  );
}
