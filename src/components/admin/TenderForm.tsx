"use client";

import { useActionState, startTransition, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { saveTender } from "@/lib/actions/admin";
import { FieldError, FormMessage, SelectField, TextArea, TextField, inputClass } from "@/components/forms";
import { MAX_UPLOAD_MB, productCategories, tenderStatuses } from "@/lib/portal";

export type TenderValues = Record<string, string | undefined>;

export function TenderForm({ id, initial }: { id?: string; initial: TenderValues }) {
  const [state, action, pending] = useActionState(saveTender, undefined);
  const v = { ...initial, ...((state?.values as TenderValues | undefined) ?? {}) };
  const e = state?.errors ?? {};

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    // Include the button that was pressed, so "Publish now" and "Save as draft" are told apart.
    const data = new FormData(form, (ev.nativeEvent as SubmitEvent).submitter);
    startTransition(() => action(data));
    const files = form.querySelector<HTMLInputElement>('input[name="files"]');
    if (files) files.value = "";
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <FormMessage state={state} />
      <section className="grid gap-5 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:grid-cols-2 md:p-8">
        <TextField name="title" label="Title" defaultValue={v.title} error={e.title} className="md:col-span-2" />
        <TextField name="referenceNo" label="Reference number" optional hint="Left empty, one is made for you, like MG-TND-2026-00001." defaultValue={v.referenceNo} error={e.referenceNo} />
        <SelectField name="category" label="Category" options={Object.entries(productCategories)} defaultValue={v.category} error={e.category} />
        {id ? (
          <SelectField
            name="status"
            label="Status"
            hint="Open tenders are public and take applications. Drafts are hidden."
            options={Object.entries(tenderStatuses).map(([k, s]) => [k, s.label])}
            placeholder="Choose…"
            defaultValue={v.status ?? "draft"}
            error={e.status}
          />
        ) : (
          <input type="hidden" name="status" value="draft" />
        )}
        <TextField name="closingDate" label="Closes" type="datetime-local" hint="India time." defaultValue={v.closingDate} error={e.closingDate} />
        <TextField name="openingDate" label="Opens" type="datetime-local" optional defaultValue={v.openingDate} error={e.openingDate} />
        <TextArea name="summary" label="Summary" hint="One or two lines for the tender list." rows={2} defaultValue={v.summary} error={e.summary} className="md:col-span-2" />
        <TextArea name="description" label="Full description" hint="Scope, specifications, delivery, inspection and other terms." rows={10} defaultValue={v.description} error={e.description} className="md:col-span-2" />
        <TextArea name="eligibility" label="Who can apply" optional rows={4} defaultValue={v.eligibility} error={e.eligibility} className="md:col-span-2" />
        <TextField name="quantity" label="Quantity" optional hint="For example 50 tonnes." defaultValue={v.quantity} error={e.quantity} />
        <TextField name="location" label="Delivery location" optional defaultValue={v.location} error={e.location} />
        <TextField name="estimatedValue" label="Estimated value (₹)" type="number" min={0} step="0.01" optional defaultValue={v.estimatedValue} error={e.estimatedValue} />
        <TextField name="emdAmount" label="EMD (₹)" type="number" min={0} step="0.01" optional defaultValue={v.emdAmount} error={e.emdAmount} />
        <TextField name="bgPercent" label="Bank guarantee (% of order)" type="number" min={0} max={100} step="0.01" optional defaultValue={v.bgPercent} error={e.bgPercent} />
        <TextField name="completionDays" label="Time to finish (days)" type="number" min={1} optional hint="Days to complete supply after the purchase order." defaultValue={v.completionDays} error={e.completionDays} />
        <TextField
          name="paymentTerms"
          label="Payment terms"
          optional
          defaultValue={v.paymentTerms ?? "Purchase order with 100% inland letter of credit (LC)"}
          error={e.paymentTerms}
          className="md:col-span-2"
        />
        <label className="block md:col-span-2">
          <span className="font-semibold text-forest">
            Add tender documents <span className="font-normal text-stone">(optional, up to 6)</span>
          </span>
          <span className="mt-0.5 block text-sm text-stone">PDF or images, up to {MAX_UPLOAD_MB} MB each. Anyone can download them once the tender is published.</span>
          <input
            type="file"
            name="files"
            multiple
            accept="application/pdf,image/jpeg,image/png,image/webp"
            className={`${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-paper`}
          />
          <FieldError id="err-files" msg={e.files} />
        </label>
      </section>
      <div className="flex flex-wrap items-center gap-3">
        {id ? (
          <button
            type="submit"
            name="intent"
            value="save"
            disabled={pending}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-lg font-semibold text-paper hover:bg-leaf disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> : null}
            Save changes
          </button>
        ) : (
          <>
            <button
              type="submit"
              name="intent"
              value="publish"
              disabled={pending}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-lg font-semibold text-paper hover:bg-leaf disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> : null}
              Publish now
            </button>
            <button
              type="submit"
              name="intent"
              value="draft"
              disabled={pending}
              className="rounded-full border-2 border-forest px-8 py-3 text-lg font-semibold text-forest hover:bg-forest hover:text-paper disabled:cursor-wait disabled:opacity-70"
            >
              Save as draft
            </button>
          </>
        )}
      </div>
      {!id ? (
        <p className="text-sm text-stone">
          Publishing makes the tender public at /tenders so vendors can apply, and tells registered vendors who supply
          this category.
        </p>
      ) : null}
      <FormMessage state={state} />
    </form>
  );
}
