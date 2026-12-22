import { Suspense } from "react";
import { SignUpForm } from "./AuthForm";
import { ButtonLink } from "./Button";
import { getCurrentUser } from "@/lib/server/auth";

/**
 * The sign-up form on the FPO page, so an FPO reads the details and registers on one page.
 * Someone already signed in gets a link on to their registration instead of a second account.
 */
export function FpoSignUp() {
  return (
    <Suspense fallback={<SignUpForm />}>
      <Resolved />
    </Suspense>
  );
}

async function Resolved() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return <SignUpForm />;
  if (user.role === "admin") {
    return (
      <div>
        <p className="text-lg text-stone">You are signed in as an admin.</p>
        <ButtonLink href="/admin" className="mt-5">Go to admin</ButtonLink>
      </div>
    );
  }
  return (
    <div>
      <p className="text-lg text-stone">You are signed in. Next, finish your Farmer Producer Organisation (FPO) registration.</p>
      <ButtonLink href="/portal/registration" className="mt-5">Finish my registration</ButtonLink>
    </div>
  );
}
