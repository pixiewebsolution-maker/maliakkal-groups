import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for FPO (Farmer Producer Organisation): Food (Ready to Eat & Drink)",
  description:
    "Tenders for FPO (Farmer Producer Organisations) to make our five Food (Ready to Eat & Drink) products: verified production cost plus a 50% profit margin, paid through an Inland Letter of Credit. Terms and conditions.",
  alternates: { canonical: tenderTracks.fpo.href },
};

export default function FpoTendersPage() {
  return <TenderTrackPage track={tenderTracks.fpo} />;
}
