import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to the Maliakkal Groups tender portal.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" intro="Log in to the tender portal with the email you registered with.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
