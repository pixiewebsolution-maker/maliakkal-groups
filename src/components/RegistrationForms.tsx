"use client";

import { useActionState, useState, useSyncExternalStore, startTransition, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { submitAdvisor, submitBpl } from "@/lib/actions/registrations";
import { FieldError, FormMessage, SelectField, SubmitButton, TextArea, TextField, inputClass } from "@/components/forms";
import { ADVISORY_FEE_TEXT, MAX_UPLOAD_MB, REPLY_DAYS, advisorCategories, advisorDivisions, bplProofs } from "@/lib/portal";
import type { FormState } from "@/lib/validation";

const fileClass = `${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-paper`;

/** Submits without React resetting the form, so a mistake doesn't wipe what was typed or chosen. */
function useForm(fn: (prev: FormState, form: FormData) => Promise<FormState>) {
  const [state, action] = useActionState(fn, undefined);
  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    startTransition(() => action(data));
  }
  const v = (state?.values ?? {}) as Record<string, string | undefined>;
  return { state, action, onSubmit, v, e: state?.errors ?? {} };
}

function FileField({ name, label, hint, error, accept, optional }: { name: string; label: string; hint: string; error?: string; accept: string; optional?: boolean }) {
  return (
    <label className="block">
      <span className="block font-semibold text-forest">
        {label}
        {optional ? <span className="font-normal text-stone"> (optional)</span> : null}
      </span>
      <input
        type="file"
        name={name}
        accept={accept}
        className={fileClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={`hint-${name}${error ? ` err-${name}` : ""}`}
      />
      <span id={`hint-${name}`} className="mt-1.5 block text-sm text-stone">
        {hint}
      </span>
      <FieldError id={`err-${name}`} msg={error} />
    </label>
  );
}

function Agree({ name, error, children }: { name: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="flex items-start gap-3">
        <input type="checkbox" name={name} className="mt-1 h-5 w-5 shrink-0 accent-forest" aria-invalid={error ? true : undefined} aria-describedby={error ? `err-${name}` : undefined} />
        <span className="text-forest">{children}</span>
      </label>
      <FieldError id={`err-${name}`} msg={error} />
    </div>
  );
}

function Done({ title, number, children }: { title: string; number: string; children: ReactNode }) {
  return (
    <div role="status" className="shadow-card rounded-[2rem] bg-paper-2 p-7 md:p-10">
      <CheckCircle2 className="h-10 w-10 text-leaf" aria-hidden />
      <h2 className="display mt-4 text-4xl text-forest">{title}</h2>
      <p className="mt-3 text-lg text-forest">
        Your registration number is <strong className="whitespace-nowrap">{number}</strong>. Please keep it.
      </p>
      <p className="mt-2 text-forest">
        See how it&apos;s going any time on the{" "}
        <Link href={`/track?no=${encodeURIComponent(number)}`} className="font-semibold underline decoration-leaf underline-offset-4">
          Current Stage page
        </Link>
        .
      </p>
      <div className="mt-3 max-w-[60ch] text-stone">{children}</div>
    </div>
  );
}

const box = "grid gap-5 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8";

/* ---------------------------------------------------------- advisory board */

const noSubscribe = () => () => {};
/** The division picked on the home page cards (?division=power), read in the browser only. */
function useLinkDivision() {
  const d = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("division") ?? "", () => "");
  return d in advisorDivisions ? d : "";
}

export function AdvisorForm() {
  const division = useLinkDivision();
  const { state, action, onSubmit, v, e } = useForm(submitAdvisor);
  const [category, setCategory] = useState(v.category ?? "");

  if (state?.ok && state.message) {
    return (
      <Done title="Registration sent" number={state.message}>
        We&apos;ll contact you within {REPLY_DAYS} days. Once we confirm your application, the non-refundable registration
        fee of {ADVISORY_FEE_TEXT} is paid online or by bank transfer.
      </Done>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      <section className={box}>
        <h2 className="display text-3xl text-forest">Your details</h2>
        <TextField name="name" label="Full name" autoComplete="name" defaultValue={v.name} error={e.name} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" defaultValue={v.phone} error={e.phone} />
          <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
        </div>
        <SelectField
          key={division}
          name="division"
          label="Division"
          options={Object.entries(advisorDivisions)}
          placeholder="Choose the division you want to advise"
          defaultValue={v.division ?? division}
          error={e.division}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            name="category"
            label="Advisor category"
            options={Object.entries(advisorCategories)}
            placeholder="Choose the one that suits you"
            defaultValue={v.category}
            onChange={(ev) => setCategory(ev.currentTarget.value)}
            error={e.category}
          />
          {category === "other" ? (
            <TextField name="categoryOther" label="Your area of advice" defaultValue={v.categoryOther} error={e.categoryOther} />
          ) : null}
        </div>
        <TextField name="qualification" label="Educational qualification" placeholder="For example: LLB, CA, MBA, MSc Agriculture" defaultValue={v.qualification} error={e.qualification} />
        <FileField name="photo" label="Latest photograph" hint={`JPG or PNG, up to ${MAX_UPLOAD_MB} MB.`} accept="image/jpeg,image/png,image/webp" error={e.photo} />
      </section>

      <section className={box}>
        <h2 className="display text-3xl text-forest">Terms &amp; conditions</h2>
        <Agree name="terms" error={e.terms}>
          I have read, understood and agree to the{" "}
          <a href="#terms" className="font-semibold underline decoration-leaf underline-offset-4">
            Trust Advisory Board terms and conditions
          </a>{" "}
          on this page, including the non-refundable registration fee of {ADVISORY_FEE_TEXT}.
        </Agree>
      </section>

      <FormMessage state={state} />
      <SubmitButton pendingText="Sending…" className="w-full sm:w-auto">Submit registration</SubmitButton>
    </form>
  );
}

/* ------------------------------------------------------------ BPL families */

export function BplForm() {
  const { state, action, onSubmit, v, e } = useForm(submitBpl);

  if (state?.ok && state.message) {
    return (
      <Done title="Family registered" number={state.message}>
        Our team will check your documents and call you within {REPLY_DAYS} days. Once your family is verified, you can
        buy the full Food (Ready to Eat & Drink) package for ₹24 (Except Transport and Taxes).
      </Done>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      <section className={box}>
        <h2 className="display text-3xl text-forest">The family</h2>
        <div className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <TextField name="headName" label="Head of the family" autoComplete="name" defaultValue={v.headName} error={e.headName} />
          <TextField name="familyMembers" label="Family members" type="number" inputMode="numeric" min={1} max={30} defaultValue={v.familyMembers} error={e.familyMembers} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" defaultValue={v.phone} error={e.phone} />
          <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
        </div>
        <TextArea name="address" label="Address" hint="House name or number, street, and village or town." rows={2} autoComplete="street-address" defaultValue={v.address} error={e.address} />
        <div className="grid gap-5 sm:grid-cols-3">
          <TextField name="district" label="District" defaultValue={v.district} error={e.district} />
          <TextField name="state" label="State" autoComplete="address-level1" defaultValue={v.state ?? "Kerala"} error={e.state} />
          <TextField name="pincode" label="PIN code" inputMode="numeric" autoComplete="postal-code" maxLength={6} defaultValue={v.pincode} error={e.pincode} />
        </div>
      </section>

      <section className={box}>
        <h2 className="display text-3xl text-forest">Proof of BPL status</h2>
        <SelectField name="proofType" label="Proof you have" options={Object.entries(bplProofs)} defaultValue={v.proofType} error={e.proofType} />
        <TextField name="proofNumber" label="Card or certificate number" optional className="sm:max-w-[24rem]" defaultValue={v.proofNumber} error={e.proofNumber} />
        <FileField
          name="proof"
          label="Photo or scan of the proof"
          hint={`The page that shows the card type and family members. PDF, JPG or PNG, up to ${MAX_UPLOAD_MB} MB.`}
          accept="application/pdf,image/jpeg,image/png,image/webp"
          error={e.proof}
        />
        <FileField
          name="idProof"
          label="ID proof of the head of the family"
          hint="Aadhaar, voter ID or similar. PDF, JPG or PNG."
          accept="application/pdf,image/jpeg,image/png,image/webp"
          optional
          error={e.idProof}
        />
      </section>

      <section className={box}>
        <h2 className="display text-3xl text-forest">Anything else</h2>
        <TextField name="churchName" label="Christian church that helped you register" optional hint="If a participating local Christian church is helping you." defaultValue={v.churchName} error={e.churchName} />
        <TextArea name="notes" label="Anything we should know" optional rows={3} hint="For example, someone in the family who is ill, elderly or has a disability." defaultValue={v.notes} error={e.notes} />
        <Agree name="declaration" error={e.declaration}>
          I confirm these details and documents are true. I understand the ₹24 (Except Transport and Taxes) support continues only while our team can
          verify the family&apos;s eligibility.
        </Agree>
      </section>

      <FormMessage state={state} />
      <SubmitButton pendingText="Sending…" className="w-full sm:w-auto">Register the family</SubmitButton>
    </form>
  );
}
