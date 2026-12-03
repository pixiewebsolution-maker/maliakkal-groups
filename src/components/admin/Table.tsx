import type { ReactNode } from "react";

/** A scrollable data table with a caption for screen readers. */
export function Table({ caption, head, children, minWidth = "48rem" }: { caption: string; head: string[]; children: ReactNode; minWidth?: string }) {
  return (
    <div className="overflow-x-auto rounded-[1.5rem] border border-line bg-paper-2">
      <table className="w-full text-left" style={{ minWidth }}>
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-line text-sm text-stone">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export const td = "px-5 py-3.5 align-top";
