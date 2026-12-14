import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { WaterPanel } from "@/components/ProjectPanels";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Water: AWG Water (Water from Air)",
  description:
    "Tenders for our water project: atmospheric water generators (AWG), water purification and bottling. Supply, installation and maintenance. Terms and conditions.",
  alternates: { canonical: tenderTracks.water.href },
};

export default function WaterTendersPage() {
  return <TenderTrackPage track={tenderTracks.water} project={<WaterPanel />} />;
}
