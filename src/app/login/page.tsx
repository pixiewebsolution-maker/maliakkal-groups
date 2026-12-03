import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Maliakkal Groups account.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" intro="Log in with the phone number or email you registered with.">
      <AuthForm mode="login" />
    </AuthShell>
  );
}
