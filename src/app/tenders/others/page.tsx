import type { Metadata } from "next";
import { TenderTrackPage } from "@/components/TenderTrackPage";
import { tenderTracks } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender for Others: Electricity, Water, Land, Vehicles and Machinery",
  description:
    "Tenders for the other needs of our projects: electricity, water, land, vehicles, machinery, and other materials and services. Terms and conditions.",
  alternates: { canonical: tenderTracks.others.href },
};

export default function OtherTendersPage() {
  return <TenderTrackPage track={tenderTracks.others} />;
}
