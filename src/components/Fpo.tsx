import { Fragment, type ReactNode } from "react";

/** Shows every "FPO" in a piece of text in green. On a dark green background pass "text-lime". */
export function greenFpo(text: string, className = "text-leaf"): ReactNode {
  const parts = text.split(/\b(FPO)\b/);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    p === "FPO" ? (
      <span key={i} className={className}>
        FPO
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}
