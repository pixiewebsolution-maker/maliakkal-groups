import Link from "next/link";
import type { ReactNode } from "react";
import { inputClass } from "@/lib/ui";

/*
 * The filter bar above admin lists: a full-width search on top, then labelled dropdowns
 * and the buttons in one row. Every control is the same height, so they line up at any width.
 */
const control = `${inputClass.replace("mt-2", "mt-1.5").replace("py-3", "py-0")} h-12`;
const labelText = "text-sm font-semibold text-forest";

export function FilterBar({ children }: { children: ReactNode }) {
  return (
    <form method="get" className="mb-6 grid gap-4 rounded-[1.5rem] border border-line bg-paper-2 p-5 sm:grid-cols-2 xl:grid-cols-4">
      {children}
    </form>
  );
}

export function FilterSearch({ placeholder, defaultValue }: { placeholder: string; defaultValue?: string }) {
  return (
    <label className="block min-w-0 sm:col-span-2 xl:col-span-4">
      <span className={labelText}>Search</span>
      <input type="search" name="q" defaultValue={defaultValue} placeholder={placeholder} className={control} />
    </label>
  );
}

export function FilterSelect({
  name,
  label,
  any,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  any: string;
  options: [string, string][];
  defaultValue?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className={labelText}>{label}</span>
      <select name={name} defaultValue={defaultValue ?? ""} className={`${control} pr-9 text-ellipsis`}>
        <option value="">{any}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Filter and Clear, sitting on the same line as the dropdowns. */
export function FilterButtons({ clearHref, className = "" }: { clearHref: string; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <button type="submit" className="h-12 rounded-full bg-forest px-6 font-semibold text-paper hover:bg-leaf">
        Filter
      </button>
      <Link href={clearHref} className="inline-flex h-12 items-center rounded-full px-5 font-semibold text-forest hover:bg-forest/8">
        Clear
      </Link>
    </div>
  );
}
