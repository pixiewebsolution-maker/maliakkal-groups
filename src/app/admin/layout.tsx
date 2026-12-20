import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/portal/Shell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin | Maliakkal Groups" },
  robots: { index: false },
};

const items = [
  { href: "/admin", label: "Overview", icon: "LayoutDashboard" as const, exact: true },
  { href: "/admin/registrations", label: "Tender registrations", icon: "Users" as const },
  { href: "/admin/tenders", label: "Tenders", icon: "Gavel" as const },
  { href: "/admin/applications", label: "Applications", icon: "FileText" as const },
  { href: "/admin/advisory", label: "Advisory Board", icon: "Briefcase" as const },
  { href: "/admin/bpl", label: "BPL families", icon: "HeartHandshake" as const },
  { href: "/admin/complaints", label: "Complaint Cell", icon: "MessageSquareWarning" as const },
  { href: "/admin/team", label: "Admin team", icon: "ShieldCheck" as const },
  { href: "/admin/account", label: "Account", icon: "UserCog" as const },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Shell title="Admin" items={items}>
      {children}
    </Shell>
  );
}
