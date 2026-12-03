import { Download, FileText } from "lucide-react";
import { downloads } from "@/lib/site";

/** The partner documents copied from the old site, with download buttons. */
export function DownloadsList() {
  return (
  <section className="container-x pb-20 md:pb-28">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Partner documents</h2>
        <p data-reveal className="mt-6 max-w-[44ch] text-lg text-stone">
          Use these documents only after you receive an intimation from us. Downloading, using or copying them
          without our approval is not allowed.
        </p>
        <div className="mt-8 rounded-[1.5rem] border-2 border-saffron/60 bg-saffron/8 p-6">
          <p className="font-semibold text-forest">Do not alter agreements</p>
          <p className="mt-2 text-stone">
            Fill in only the required details. Changing the wording of any agreement without permission from the
            concerned authority can lead to legal action.
          </p>
        </div>
      </div>
      <ul data-reveal-stagger className="divide-y divide-line border-y border-line">
        {downloads.map((d) => (
          <li key={d.name} className="flex items-center justify-between gap-4 py-4">
            <span className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
              <span>
                <span className="font-medium text-forest">{d.name}</span>
                <span className="mt-0.5 block text-sm text-stone">
                  {d.format}, {d.size}
                  {"warn" in d && d.warn ? " · do not alter" : ""}
                </span>
              </span>
            </span>
            <a
              href={d.file}
              download
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-forest px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-paper"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
  );
}
