"use client";

import { useActionState, useRef, useEffect } from "react";
import { CheckCircle2, Circle, FileText, ImageIcon, Trash2, Upload } from "lucide-react";
import { deleteDocument, uploadDocument } from "@/lib/actions/portal";
import { FormMessage, SelectField, SubmitButton, TextField, FieldError, inputClass } from "@/components/forms";
import { MAX_UPLOAD_MB, documentKinds, formatBytes, profileDocumentKinds, type DocumentKind } from "@/lib/portal";

export type DocItem = { id: string; kind: string; label: string | null; originalName: string; size: number; mimeType: string; createdAt: string };

export function DocumentList({ docs, canDelete }: { docs: DocItem[]; canDelete: boolean }) {
  if (!docs.length) return <p className="text-stone">No documents uploaded yet.</p>;
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
      {docs.map((d) => {
        const Icon = d.mimeType.startsWith("image/") ? ImageIcon : FileText;
        return (
          <li key={d.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <Icon className="h-5 w-5 shrink-0 text-leaf" aria-hidden />
            <div className="min-w-0 flex-1">
              <a href={`/api/files/${d.id}`} target="_blank" rel="noopener" className="font-semibold break-all text-forest underline decoration-leaf underline-offset-4">
                {documentKinds[d.kind as DocumentKind] ?? d.kind}
                {d.label ? `: ${d.label}` : ""}
              </a>
              <span className="block text-sm break-all text-stone">
                {d.originalName}, {formatBytes(d.size)}
              </span>
            </div>
            {canDelete ? (
              <form action={deleteDocument}>
                <input type="hidden" name="id" value={d.id} />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-stone hover:bg-red-50 hover:text-red-800"
                  aria-label={`Remove ${documentKinds[d.kind as DocumentKind] ?? d.kind}, ${d.originalName}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden /> Remove
                </button>
              </form>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function DocumentsPanel({ docs, required, editable }: { docs: DocItem[]; required: DocumentKind[]; editable: boolean }) {
  const [state, action] = useActionState(uploadDocument, undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const have = new Set(docs.map((d) => d.kind));
  const e = state?.errors ?? {};

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <section id="documents" aria-labelledby="documents-h" className="scroll-mt-28 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8">
      <h2 id="documents-h" className="display text-3xl text-forest">
        Documents
      </h2>
      <p className="mt-1 max-w-[62ch] text-stone">
        PDF, JPG, PNG or WebP, up to {MAX_UPLOAD_MB} MB each. Only you and our team can see them.
      </p>

      <h3 className="mt-6 font-semibold text-forest">Needed before you submit</h3>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {required.map((k) => (
          <li key={k} className="flex items-center gap-2">
            {have.has(k) ? <CheckCircle2 className="h-5 w-5 text-leaf" aria-hidden /> : <Circle className="h-5 w-5 text-stone/50" aria-hidden />}
            <span className={have.has(k) ? "text-forest" : "text-stone"}>
              {documentKinds[k]}
              <span className="sr-only">{have.has(k) ? ": uploaded" : ": not uploaded yet"}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-stone">Also useful: PAN card, qualification and experience certificates, your company or team profile.</p>

      <div className="mt-6">
        <DocumentList docs={docs} canDelete={editable} />
      </div>

      {editable ? (
        <form ref={formRef} action={action} className="mt-6 grid gap-5 rounded-2xl border border-dashed border-forest/25 p-5 md:grid-cols-2">
          <SelectField
            name="kind"
            label="Document"
            options={profileDocumentKinds.map((k) => [k, documentKinds[k]])}
            error={e.kind}
            defaultValue={required.find((k) => !have.has(k)) ?? ""}
            key={required.find((k) => !have.has(k)) ?? "none"}
          />
          <TextField name="label" label="Note" optional hint="For example “Class 12 marksheet”." maxLength={120} />
          <label className="block md:col-span-2">
            <span className="font-semibold text-forest">File</span>
            <input
              type="file"
              name="file"
              accept="application/pdf,image/jpeg,image/png,image/webp"
              className={`${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-paper`}
              aria-invalid={e.file ? true : undefined}
              aria-describedby={e.file ? "err-file" : undefined}
            />
            <FieldError id="err-file" msg={e.file} />
          </label>
          <div className="flex flex-wrap items-center gap-4 md:col-span-2">
            <SubmitButton pendingText="Uploading…">
              <Upload className="h-4 w-4" aria-hidden /> Upload
            </SubmitButton>
          </div>
          <div className="md:col-span-2">
            <FormMessage state={state} />
          </div>
        </form>
      ) : null}
    </section>
  );
}
