/**
 * Shared class names. Kept out of "use client" files so server components can use them too
 * (a server component importing a value from a client file gets a placeholder, not the value).
 */
export const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-stone/60 focus:border-leaf focus:outline-none focus-visible:outline-2 focus-visible:outline-leaf aria-[invalid=true]:border-saffron-2";
