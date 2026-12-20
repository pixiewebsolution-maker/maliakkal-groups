import { applicationStatuses, complaintStatuses, registrationStatuses, requestStatuses, tenderStatuses, toneClass } from "@/lib/portal";

const maps = { registration: registrationStatuses, tender: tenderStatuses, application: applicationStatuses, request: requestStatuses, complaint: complaintStatuses };

export function StatusBadge({ kind, status, className = "" }: { kind: keyof typeof maps; status: string; className?: string }) {
  const s = maps[kind][status] ?? { label: status, tone: "neutral" as const };
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap ring-1 ${toneClass[s.tone]} ${className}`}>
      {s.label}
    </span>
  );
}
