"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, startTransition, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { checkStage, submitComplaint } from "@/lib/actions/complaints";
import { FormMessage, SelectField, SubmitButton, TextArea, TextField } from "@/components/forms";
import { StageTracker } from "@/components/StageTracker";
import { complaintTopics, formatDate } from "@/lib/portal";

const box = "shadow-card grid gap-5 rounded-[2rem] bg-paper-2 p-7 md:p-10";

/** Submits without React resetting the form, so a mistake doesn't wipe what was typed. */
const send = (action: (f: FormData) => void) => (ev: FormEvent<HTMLFormElement>) => {
  ev.preventDefault();
  const data = new FormData(ev.currentTarget);
  startTransition(() => action(data));
};

export function ComplaintForm() {
  const [state, action] = useActionState(submitComplaint, undefined);
  const v = (state?.values ?? {}) as Record<string, string | undefined>;
  const e = state?.errors ?? {};

  if (state?.ok && state.message) {
    return (
      <div role="status" className="shadow-card self-start rounded-[2rem] bg-paper-2 p-7 md:p-10">
        <CheckCircle2 className="h-10 w-10 text-leaf" aria-hidden />
        <h2 className="display mt-4 text-4xl text-forest">Complaint received</h2>
        <p className="mt-3 text-lg text-forest">
          Your complaint number is <strong className="whitespace-nowrap">{state.message}</strong>. Please keep it.
        </p>
        <p className="mt-2 text-stone">
          We&apos;ll contact you within 48 hours. See how it&apos;s going any time on the{" "}
          <Link href={`/track?no=${encodeURIComponent(state.message)}`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
            Current Stage page
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={send(action)} noValidate className={box}>
      <TextField name="name" label="Your name" autoComplete="name" defaultValue={v.name} error={e.name} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" defaultValue={v.phone} error={e.phone} />
        <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
      </div>
      <SelectField name="topic" label="What is it about?" options={Object.entries(complaintTopics)} placeholder="Choose one" defaultValue={v.topic ?? ""} error={e.topic} />
      <TextField name="referenceNo" label="Order, registration or payment number" optional defaultValue={v.referenceNo} error={e.referenceNo} />
      <TextArea name="message" label="What happened?" hint="Say what went wrong, and the date if you know it." rows={6} defaultValue={v.message} error={e.message} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Sending…" className="w-full sm:w-auto sm:justify-self-start">
        Send complaint
      </SubmitButton>
    </form>
  );
}

export function TrackForm() {
  const [state, action] = useActionState(checkStage, undefined);
  const ref = useRef<HTMLFormElement>(null);
  const v = (state?.values ?? {}) as Record<string, string | undefined>;
  const e = state?.errors ?? {};
  const f = state?.found;

  // A link from a confirmation, such as /track?no=MG-BPL-2026-00001, fills in the number.
  useEffect(() => {
    const no = new URLSearchParams(window.location.search).get("no");
    const input = ref.current?.elements.namedItem("no");
    if (no && input instanceof HTMLInputElement && !input.value) input.value = no.slice(0, 40);
  }, []);

  return (
    <div className="space-y-6">
      <form ref={ref} action={action} onSubmit={send(action)} noValidate className={box}>
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <TextField name="no" label="Your number" placeholder="MG-BPL-2026-00001" autoComplete="off" defaultValue={v.no} error={e.no} />
          <TextField name="phone" label="Mobile number you gave us" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" defaultValue={v.phone} error={e.phone} />
        </div>
        <FormMessage state={state?.message ? { message: state.message } : undefined} />
        <SubmitButton pendingText="Checking…" className="w-full sm:w-auto sm:justify-self-start">
          Check current stage
        </SubmitButton>
      </form>
      {f ? (
        <section role="status" className="shadow-card rounded-[2rem] bg-paper-2 p-7 md:p-10">
          <h2 className="display text-3xl text-forest">{f.what}</h2>
          <p className="mt-1 text-stone">
            {f.no}, sent {formatDate(f.since)}
          </p>
          <div className="mt-6">
            <StageTracker kind={f.kind} status={f.status} />
          </div>
          {f.reply ? (
            <div className="mt-6 rounded-[1.25rem] bg-water p-5">
              <h3 className="font-semibold text-forest">Reply from our team</h3>
              <p className="mt-1 whitespace-pre-line text-forest">{f.reply}</p>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
