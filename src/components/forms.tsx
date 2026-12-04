"use client";

import { useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useFormStatus } from "react-dom";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import type { FormState } from "@/lib/validation";
import { inputClass } from "@/lib/ui";

export { inputClass };

export function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <span id={id} className="mt-1.5 block text-sm text-saffron-2">
      {msg}
    </span>
  ) : null;
}

type Common = {
  name: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
  /** Classes for the input itself, for example "uppercase" for GSTIN. */
  inputClassName?: string;
};

/*
 * Every field is laid out the same way: label, then the input, then any hint and error
 * underneath. Labels are one line, so inputs side by side always line up, whether or not
 * a field has a hint.
 */
function Label({ label, optional }: { label: ReactNode; optional?: boolean }) {
  return (
    <span className="block font-semibold text-forest">
      {label}
      {optional ? <span className="font-normal text-stone"> (optional)</span> : null}
    </span>
  );
}

function Hint({ name, hint }: { name: string; hint?: ReactNode }) {
  return hint ? (
    <span id={`hint-${name}`} className="mt-1.5 block text-sm text-stone">
      {hint}
    </span>
  ) : null;
}

const describe = (name: string, error?: string, hint?: ReactNode) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint ? `hint-${name}` : "", error ? `err-${name}` : ""].filter(Boolean).join(" ") || undefined,
});

export function TextField({ name, label, hint, error, optional, className = "", inputClassName = "", ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <Label label={label} optional={optional} />
      <input name={name} className={`${inputClass} ${inputClassName}`} {...describe(name, error, hint)} {...rest} />
      <Hint name={name} hint={hint} />
      <FieldError id={`err-${name}`} msg={error} />
    </label>
  );
}

export function TextArea({ name, label, hint, error, optional, className = "", inputClassName = "", ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`block ${className}`}>
      <Label label={label} optional={optional} />
      <textarea name={name} rows={4} className={`${inputClass} resize-y ${inputClassName}`} {...describe(name, error, hint)} {...rest} />
      <Hint name={name} hint={hint} />
      <FieldError id={`err-${name}`} msg={error} />
    </label>
  );
}

export function SelectField({
  name,
  label,
  hint,
  error,
  optional,
  className = "",
  inputClassName = "",
  options,
  placeholder = "Choose…",
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: [string, string][]; placeholder?: string }) {
  return (
    <label className={`block ${className}`}>
      <Label label={label} optional={optional} />
      <select name={name} className={`${inputClass} ${inputClassName}`} {...describe(name, error, hint)} {...rest}>
        <option value="">{placeholder}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <Hint name={name} hint={hint} />
      <FieldError id={`err-${name}`} msg={error} />
    </label>
  );
}

/** A group of radio buttons or checkboxes. */
export function ChoiceGroup({
  name,
  label,
  hint,
  error,
  optional,
  options,
  type = "radio",
  defaultValue,
  className = "",
  onChange,
}: Common & {
  options: [string, ReactNode][];
  type?: "radio" | "checkbox";
  defaultValue?: string | string[] | null;
  onChange?: (value: string, checked: boolean) => void;
}) {
  const selected = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : [];
  return (
    <fieldset className={className} {...describe(name, error, hint)}>
      <legend>
        <Label label={label} optional={optional} />
      </legend>
      <Hint name={name} hint={hint} />
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map(([v, l]) => (
          <label
            key={v}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-2.5 has-checked:border-leaf has-checked:bg-lime/25 has-focus-visible:outline-2 has-focus-visible:outline-leaf"
          >
            <input
              type={type}
              name={name}
              value={v}
              defaultChecked={selected.includes(v)}
              onChange={(e) => onChange?.(v, e.currentTarget.checked)}
              className="h-4.5 w-4.5 accent-forest focus:outline-none"
            />
            <span className="text-forest">{l}</span>
          </label>
        ))}
      </div>
      <FieldError id={`err-${name}`} msg={error} />
    </fieldset>
  );
}

export function PasswordField({ name, label, hint, error, autoComplete }: Common & { autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <Label label={label} />
      <span className="relative block">
        <input
          name={name}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          className={`${inputClass} pr-12`}
          {...describe(name, error, hint)}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute top-1/2 right-2 mt-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-stone hover:bg-forest/8 hover:text-forest"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
        </button>
      </span>
      <Hint name={name} hint={hint} />
      <FieldError id={`err-${name}`} msg={error} />
    </label>
  );
}

export function SubmitButton({
  children,
  pendingText,
  variant = "primary",
  className = "",
  name,
  value,
}: {
  children: ReactNode;
  pendingText?: string;
  variant?: "primary" | "outline" | "danger" | "light";
  className?: string;
  name?: string;
  value?: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    primary: "bg-forest text-paper hover:bg-leaf",
    outline: "border-2 border-forest text-forest hover:bg-forest hover:text-paper",
    danger: "border-2 border-red-700 text-red-800 hover:bg-red-700 hover:text-white",
    light: "bg-paper text-forest hover:bg-lime",
  }[variant];
  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors disabled:cursor-wait disabled:opacity-70 ${styles} ${className}`}
    >
      {pending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : null}
      {pending && pendingText ? pendingText : children}
    </button>
  );
}

/** The form-level message after a submit: success or the reason it failed. */
export function FormMessage({ state }: { state: FormState }) {
  return (
    <div role="status" aria-live="polite">
      {state?.message ? (
        <p
          className={`rounded-2xl px-5 py-4 ${
            state.ok ? "bg-lime/35 text-forest" : "border border-saffron/30 bg-saffron/10 text-forest"
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
