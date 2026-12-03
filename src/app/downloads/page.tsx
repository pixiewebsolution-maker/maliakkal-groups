import type { Metadata } from "next";
import { Download } from "lucide-react";
import { SimpleHero } from "@/components/SimpleHero";
import { DownloadsList } from "@/components/DownloadsList";
import { bankDetailsFile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Janamithra agreements and project reports, MOU and NCND templates, the MediBOI and AgriBOI project reports, brochures and bank details.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <>
      <SimpleHero
        title="Downloads"
        intro={
          <p>
            Documents for partners, franchisees, distributors and vendors. Use them only after you receive an
            intimation from us.
          </p>
        }
      >
        <a
          href={bankDetailsFile.file}
          download
          className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest transition-colors hover:bg-forest hover:text-paper"
        >
          <Download className="h-4 w-4" aria-hidden />
          Bank details (PDF, {bankDetailsFile.size})
        </a>
      </SimpleHero>
      <DownloadsList />
    </>
  );
}
