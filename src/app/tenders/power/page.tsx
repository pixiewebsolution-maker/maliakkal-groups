import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { EGeneratorPanel } from "@/components/ProjectPanels";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Power (Renewable Energy: Solar & Wind)",
  description:
    "Tenders for electricity for our projects: solar, wind, battery generators and energy storage. Supply, installation and maintenance. Terms and conditions.",
  alternates: { canonical: tenderTracks.power.href },
};

export default function PowerTendersPage() {
  return <TenderTrackPage track={tenderTracks.power} project={<EGeneratorPanel />} />;
}
