"use client";

import { useActionState, useState, startTransition, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { applyToTender } from "@/lib/actions/portal";
import { ChoiceGroup, FieldError, FormMessage, SelectField, TextArea, TextField, inputClass } from "@/components/forms";
import { APPLICATION_FEE, MAX_UPLOAD_MB, formatPaise, productCategories, securityModes, trackFor, type ProductCategory } from "@/lib/portal";

type Props = {
  tenderId: string;
  category: string;
  emdAmount: string | null;
  bgPercent: string | null;
  completionDays: number | null;
  /** Online payment of the application fee is switched on. */
  feeOnline: boolean;
};

const fileClass = `${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-paper`;

export function ApplyForm({ tenderId, category, emdAmount, bgPercent, completionDays, feeOnline }: Props) {
  const [state, action, pending] = useActionState(applyToTender, undefined);
  const v = (state?.values ?? {}) as Record<string, string | undefined>;
  const e = state?.errors ?? {};
  const terms = trackFor(category as ProductCategory);
  const [mode, setMode] = useState(v.securityMode ?? (emdAmount ? "emd" : ""));

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      <input type="hidden" name="tenderId" value={tenderId} />
      <div className="rounded-[1.5rem] bg-water p-5 text-forest md:px-8">
        <p className="font-semibold">
          Application fee: {formatPaise(APPLICATION_FEE.base)} (Except Transport and Taxes) + {APPLICATION_FEE.gstRate}% GST = {formatPaise(APPLICATION_FEE.total)}
        </p>
        <p className="mt-1 text-sm">
          {feeOnline
            ? "After you send this form, you pay the fee online by UPI, card or net banking. Your application goes to our team once it's paid."
            : "Online payment of the fee is coming soon. For now you can send your application without paying."}
        </p>
      </div>
      <FormMessage state={state} />

      <section className="grid gap-5 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:grid-cols-2 md:p-8">
        <h2 className="display text-3xl text-forest md:col-span-2">Your offer</h2>
        <SelectField
          name="productCategory"
          label="Product type"
          options={Object.entries(productCategories)}
          defaultValue={v.productCategory ?? category}
          error={e.productCategory}
        />
        <TextField name="quotedAmount" label="Quoted amount (₹)" type="number" min={1} step="0.01" inputMode="decimal" optional defaultValue={v.quotedAmount} error={e.quotedAmount} />
        <TextArea
          name="productOffered"
          label="Product you will supply"
          hint="Name, brand, grade or specification, packing and quantity."
          rows={4}
          defaultValue={v.productOffered}
          error={e.productOffered}
          className="md:col-span-2"
        />
        <TextField
          name="completionDays"
          label="Time to finish (days)"
          hint={completionDays ? `Days to complete supply after the purchase order. The tender asks for ${completionDays} days or less.` : "Days to complete supply after the purchase order."}
          type="number"
          min={1}
          inputMode="numeric"
          defaultValue={v.completionDays}
          error={e.completionDays}
        />
      </section>

      <section className="grid gap-5 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:grid-cols-2 md:p-8">
        <h2 className="display text-3xl text-forest md:col-span-2">EMD or bank guarantee</h2>
        <p className="-mt-3 text-stone md:col-span-2">
          {emdAmount ? `This tender asks for an EMD of ₹${Number(emdAmount).toLocaleString("en-IN")}` : "Give the earnest money deposit or bank guarantee you are furnishing"}
          {bgPercent ? `, or a bank guarantee of ${Number(bgPercent)}% of the order value` : ""}.
        </p>
        <ChoiceGroup
          name="securityMode"
          label="You are furnishing"
          options={Object.entries(securityModes)}
          defaultValue={mode}
          onChange={(val) => setMode(val)}
          error={e.securityMode}
          className="md:col-span-2"
        />
        <TextField name="securityAmount" label="Amount (₹)" type="number" min={1} step="0.01" inputMode="decimal" optional defaultValue={v.securityAmount ?? emdAmount ?? undefined} error={e.securityAmount} />
        <TextField
          name="securityReference"
          label={mode === "bg" ? "Bank guarantee number" : "Transaction, UTR or DD number"}
          optional
          defaultValue={v.securityReference}
          error={e.securityReference}
        />
        <TextField name="securityBank" label="Bank" optional defaultValue={v.securityBank} error={e.securityBank} />
        <label className="block md:col-span-2">
          <span className="font-semibold text-forest">{mode === "bg" ? "Bank guarantee document" : "EMD payment proof"}</span>
          <span className="mt-0.5 block text-sm text-stone">PDF, JPG, PNG or WebP, up to {MAX_UPLOAD_MB} MB.</span>
          <input type="file" name="securityProof" accept="application/pdf,image/jpeg,image/png,image/webp" className={fileClass} aria-invalid={e.securityProof ? true : undefined} aria-describedby={e.securityProof ? "err-securityProof" : undefined} />
          <FieldError id="err-securityProof" msg={e.securityProof} />
        </label>
      </section>

      <section className="grid gap-5 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8">
        <h2 className="display text-3xl text-forest">Payment terms and documents</h2>
        <ChoiceGroup
          name="acceptsInlandLc"
          label="Payment is by product purchase order with 100% inland letter of credit (LC). Do you accept?"
          options={[["yes", "Yes, I accept"]]}
          defaultValue={v.acceptsInlandLc}
          error={e.acceptsInlandLc}
        />
        <label className="block">
          <span className="font-semibold text-forest">
            Supporting documents <span className="font-normal text-stone">(optional, up to 5)</span>
          </span>
          <span className="mt-0.5 block text-sm text-stone">Product specifications, test reports, licences such as FSSAI, price list.</span>
          <input type="file" name="supporting" multiple accept="application/pdf,image/jpeg,image/png,image/webp" className={fileClass} />
        </label>
        <TextArea name="remarks" label="Anything else we should know" optional rows={3} defaultValue={v.remarks} error={e.remarks} />
        {"benefits" in terms ? (
          <div className="rounded-[1.25rem] bg-water p-5 text-forest">
            <h3 className="font-semibold">Farmer Producer Organisation (FPO) tender: benefits &amp; conditions</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              {terms.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <label className="flex items-start gap-3">
          <input type="checkbox" name="declaration" className="mt-1 h-5 w-5 shrink-0 accent-forest" aria-invalid={e.declaration ? true : undefined} />
          <span className="text-forest">
            I confirm this offer is true, and I will supply as described within the time I have given if the tender is
            awarded to me. I have read and agree to the{" "}
            {"benefits" in terms ? "benefits and conditions above, and the " : null}
            <a href={`${terms.href}#terms`} target="_blank" rel="noopener" className="font-semibold underline decoration-leaf underline-offset-4">
              terms and conditions for {terms.short}
            </a>
            .
          </span>
        </label>
        <FieldError id="err-declaration" msg={e.declaration} />
      </section>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-lg font-semibold text-paper hover:bg-leaf disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> : null}
        {pending ? (feeOnline ? "Saving your application…" : "Sending your application…") : feeOnline ? "Continue to payment" : "Send application"}
      </button>
      <FormMessage state={state} />
    </form>
  );
}
