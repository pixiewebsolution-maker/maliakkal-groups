import type { Activity } from "@/db/schema";
import { contactChannels, formatDateTime, type ContactChannel } from "@/lib/portal";

const typeLabel: Record<string, string> = { status_change: "Status", contact: "Contact", note: "Note", email: "Email" };

export function ActivityLog({ items }: { items: { a: Activity; actor: string | null }[] }) {
  if (!items.length) return <p className="text-stone">Nothing recorded yet.</p>;
  return (
    <ol className="space-y-4">
      {items.map(({ a, actor }) => (
        <li key={a.id} className="border-l-2 border-leaf pl-4">
          <p className="text-sm font-semibold text-forest">
            {a.channel ? contactChannels[a.channel as ContactChannel] : typeLabel[a.type]}
            {a.visibleToApplicant ? <span className="ml-2 font-normal text-stone">shown to applicant</span> : null}
          </p>
          <p className="whitespace-pre-line text-ink">{a.message}</p>
          <p className="text-sm text-stone">
            {formatDateTime(a.createdAt)}
            {actor ? ` · ${actor}` : ""}
          </p>
        </li>
      ))}
    </ol>
  );
}
