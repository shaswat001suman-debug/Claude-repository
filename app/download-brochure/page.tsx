import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrochureDownloadForm } from "@/components/forms/BrochureDownloadForm";

export const metadata: Metadata = generatePageMetadata({
  title: "Download Brochure | India Battery International Show 2026",
  description:
    "Download the official India Battery International Show 2026 brochure — exhibitor information, floor plan overview, B2B matchmaking, sponsorship packages, and event details.",
  path: "/download-brochure",
});

// Update the brochure file path when the final PDF is ready.

const BROCHURE_CONTENTS = [
  "Event overview and objectives",
  "Exhibition floor plan and sector layout",
  "Exhibitor categories and who should exhibit",
  "Stall size options and booth packages",
  "B2B matchmaking and networking programme",
  "Sponsorship packages — all tiers and benefits",
  "Visitor profile and expected audience",
  "Venue details and travel information",
  "Organisers' contact information and booking process",
];

export default function DownloadBrochurePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Download Brochure" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Download the Official Show Brochure
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Get the complete India Battery International Show 2026 brochure — everything you need
              to plan your participation as an exhibitor, sponsor, or visitor.
            </p>
          </div>
        </div>
      </section>

      {/* Content + Form */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* What's in the Brochure */}
            <div>
              <SectionHeading
                label="Brochure Contents"
                title="What's Inside the Brochure"
                align="left"
                className="mb-8"
              />
              <ul className="space-y-3">
                {BROCHURE_CONTENTS.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                    <span className="text-text-secondary text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-5 bg-brand-elevated border border-brand-border rounded-xl">
                <p className="text-text-secondary text-sm leading-relaxed">
                  The brochure is available in PDF format. Submit the form to receive your download
                  link. Our team may also follow up with additional information relevant to your
                  area of interest.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-brand-elevated border border-brand-border rounded-xl p-6 lg:p-8">
              <h2 className="font-syne font-bold text-xl text-white mb-2">Download Brochure</h2>
              <p className="text-text-muted text-sm mb-6">Fill in your details to access the official show brochure.</p>
              <BrochureDownloadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
