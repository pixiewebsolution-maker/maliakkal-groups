import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for FPOs",
  description: "Tenders for food items from Farmer Producer Organisations (FPOs): production cost + 50% profit margin, paid by Letter of Credit. Terms and conditions.",
  alternates: { canonical: tenderTracks.fpo.href },
};

export default function FpoTendersPage() {
  return <TenderTrackPage track={tenderTracks.fpo} />;
}
