import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Foods (Only. FPO): Raw Material for Foods (Ready to Cook)",
  description:
    "Tenders only for FPO (Farmer Producer Organisations), for the raw material of Foods (Ready to Cook): millets and pulses, rice, vegetables and fruits. Bank guarantee of 100% of the project cost. Terms and conditions.",
  alternates: { canonical: tenderTracks.foods.href },
};

export default function FoodsRawMaterialTendersPage() {
  return <TenderTrackPage track={tenderTracks.foods} />;
}
