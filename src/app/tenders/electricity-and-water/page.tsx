import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Others: Electricity and Water",
  description: "Tenders for electricity and water projects: solar, wind, battery generators and drinking water machines. Terms and conditions.",
  alternates: { canonical: tenderTracks.others.href },
};

export default function ElectricityWaterTendersPage() {
  return <TenderTrackPage track={tenderTracks.others} />;
}
