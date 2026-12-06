import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Others: Land, Vehicles, Machinery and More",
  description:
    "Tenders for the other needs of our projects: land, vehicles, machinery, and other materials and services. Terms and conditions.",
  alternates: { canonical: tenderTracks.others.href },
};

export default function OtherTendersPage() {
  return <TenderTrackPage track={tenderTracks.others} />;
}
