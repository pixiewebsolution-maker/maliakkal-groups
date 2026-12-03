import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create your Maliakkal Groups account.",
  alternates: { canonical: "/register" },
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" intro="One account for your registrations, service requests and documents across every Maliakkal venture.">
      <AuthForm mode="register" />
    </AuthShell>
  );
}
