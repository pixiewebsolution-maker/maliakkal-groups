import type { Metadata } from "next";
import { AccountView } from "@/components/portal/AccountView";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return <AccountView />;
}
