import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/portal/Shell";

export const metadata: Metadata = {
  title: { default: "Tender portal", template: "%s | Tender portal | Maliakkal Groups" },
  robots: { index: false },
};

const items = [
  { href: "/portal", label: "Dashboard", icon: "LayoutDashboard" as const, exact: true },
  { href: "/portal/registration", label: "My registration", icon: "ClipboardList" as const },
  { href: "/tenders", label: "Open tenders", icon: "Gavel" as const },
  { href: "/portal/applications", label: "My applications", icon: "FileText" as const },
  { href: "/portal/account", label: "Account", icon: "UserCog" as const },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <Shell title="Tender portal" items={items}>
      {children}
    </Shell>
  );
}
