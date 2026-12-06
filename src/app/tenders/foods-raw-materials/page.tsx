import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Foods (Ready to Cook): Raw Materials",
  description:
    "Tenders for the raw materials of Foods (Ready to Cook): millets, rice, wheat, vegetables and fruits. Bank guarantee of 100% of the project cost. Terms and conditions.",
  alternates: { canonical: tenderTracks.foods.href },
};

export default function FoodsRawMaterialTendersPage() {
  return <TenderTrackPage track={tenderTracks.foods} />;
}
