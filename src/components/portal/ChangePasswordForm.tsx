"use client";

import { useActionState } from "react";
import { changePassword } from "@/lib/actions/auth";
import { FormMessage, PasswordField, SubmitButton } from "@/components/forms";

export function ChangePasswordForm() {
  const [state, action] = useActionState(changePassword, undefined);
  const e = state?.errors ?? {};
  return (
    <form action={action} noValidate className="space-y-5">
      <PasswordField name="current" label="Current password" autoComplete="current-password" error={e.current} />
      <PasswordField name="password" label="New password" hint="At least 10 characters, with a number." autoComplete="new-password" error={e.password} />
      <PasswordField name="confirm" label="Confirm new password" autoComplete="new-password" error={e.confirm} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Change password</SubmitButton>
    </form>
  );
}
