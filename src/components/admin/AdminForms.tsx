"use client";

import { useActionState, useEffect, useRef } from "react";
import { addNote, logContact, setApplicationStatus, setComplaintStatus, setRegistrationStatus, setRequestStatus } from "@/lib/actions/admin";
import { ChoiceGroup, FormMessage, SelectField, SubmitButton, TextArea } from "@/components/forms";
import { applicationStatuses, complaintStatuses, contactChannels, registrationStatuses, requestStatuses } from "@/lib/portal";
import type { FormState } from "@/lib/validation";

function useResetOnSuccess(state: FormState) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  return ref;
}

const Notify = () => (
  <label className="flex items-center gap-2.5">
    <input type="checkbox" name="notify" defaultChecked className="h-4.5 w-4.5 accent-forest" />
    <span className="text-forest">Email the applicant about this</span>
  </label>
);

export function RegistrationStatusForm({ userId, status }: { userId: string; status: string }) {
  const [state, action] = useActionState(setRegistrationStatus, undefined);
  const options = Object.entries(registrationStatuses)
    .filter(([k]) => k !== "draft")
    .map(([k, v]) => [k, v.label] as [string, string]);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="userId" value={userId} />
      <SelectField name="status" label="Status" options={options} defaultValue={status === "draft" ? "" : status} key={status} />
      <TextArea name="note" label="Message to the applicant" hint="Required for “Changes needed” and “Not approved”. They see it on their dashboard." rows={3} error={state?.errors?.note} />
      <Notify />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Update status</SubmitButton>
    </form>
  );
}

export function ApplicationStatusForm({ id, status }: { id: string; status: string }) {
  const [state, action] = useActionState(setApplicationStatus, undefined);
  const options = Object.entries(applicationStatuses)
    .filter(([k]) => k !== "withdrawn" && k !== "payment_pending")
    .map(([k, v]) => [k, v.label] as [string, string]);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <SelectField name="status" label="Status" options={options} defaultValue={status} key={status} />
      <TextArea name="note" label="Message to the applicant" optional rows={3} />
      <Notify />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Update status</SubmitButton>
    </form>
  );
}

export function ContactForm({ userId, applicationId }: { userId: string; applicationId?: string }) {
  const [state, action] = useActionState(logContact, undefined);
  const ref = useResetOnSuccess(state);
  return (
    <form ref={ref} action={action} className="space-y-4">
      <input type="hidden" name="userId" value={userId} />
      {applicationId ? <input type="hidden" name="applicationId" value={applicationId} /> : null}
      <ChoiceGroup name="channel" label="Contacted by" options={Object.entries(contactChannels)} error={state?.errors?.channel} />
      <TextArea name="message" label="What was said or sent" rows={3} error={state?.errors?.message} />
      <label className="flex items-center gap-2.5">
        <input type="checkbox" name="share" className="h-4.5 w-4.5 accent-forest" />
        <span className="text-forest">Show this on the applicant&apos;s dashboard</span>
      </label>
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…" variant="outline">Record contact</SubmitButton>
    </form>
  );
}

export function NoteForm({ userId }: { userId: string }) {
  const [state, action] = useActionState(addNote, undefined);
  const ref = useResetOnSuccess(state);
  return (
    <form ref={ref} action={action} className="space-y-4">
      <input type="hidden" name="userId" value={userId} />
      <TextArea name="message" label="Internal note" hint="Only admins see notes." rows={2} error={state?.errors?.message} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…" variant="outline">Add note</SubmitButton>
    </form>
  );
}

/** Review an Advisory Board or BPL family registration. */
export function RequestStatusForm({ kind, id, status, note, hasEmail }: { kind: "advisor" | "bpl"; id: string; status: string; note: string | null; hasEmail: boolean }) {
  const [state, action] = useActionState(setRequestStatus, undefined);
  const options = Object.entries(requestStatuses).map(([k, v]) => [k, v.label] as [string, string]);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <SelectField name="status" label="Status" options={options} defaultValue={status} key={status} />
      <TextArea name="note" label="Internal note" hint="Only admins see this. For example, when you called and what was agreed." rows={3} defaultValue={note ?? ""} />
      {hasEmail ? (
        <label className="flex items-center gap-2.5">
          <input type="checkbox" name="notify" defaultChecked className="h-4.5 w-4.5 accent-forest" />
          <span className="text-forest">Email them when approved or not approved</span>
        </label>
      ) : null}
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Save</SubmitButton>
    </form>
  );
}

/** Set a complaint's stage and reply to the person who sent it. */
export function ComplaintStatusForm({ id, status, reply, note, hasEmail }: { id: string; status: string; reply: string | null; note: string | null; hasEmail: boolean }) {
  const [state, action] = useActionState(setComplaintStatus, undefined);
  const options = Object.entries(complaintStatuses).map(([k, v]) => [k, v.label] as [string, string]);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <SelectField name="status" label="Stage" options={options} defaultValue={status} key={status} />
      <TextArea name="reply" label="Reply" hint="They see this when they check the current stage." defaultValue={reply ?? ""} />
      <TextArea name="note" label="Internal note" hint="Only admins see this." rows={2} defaultValue={note ?? ""} />
      {hasEmail ? (
        <label className="flex items-center gap-2.5">
          <input type="checkbox" name="notify" defaultChecked className="h-4.5 w-4.5 accent-forest" />
          <span className="text-forest">Email them the stage and reply</span>
        </label>
      ) : null}
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Save</SubmitButton>
    </form>
  );
}
