import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { CONTACTS } from "@/lib/constants/event";
import { STALL_SIZES } from "@/lib/constants/exhibitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/ui/ContactCard";
import { ExhibitorInquiryForm } from "@/components/forms/ExhibitorInquiryForm";

export const metadata: Metadata = generatePageMetadata({
  title: "Book a Stall | India Battery International Show 2026",
  description:
    "Reserve your exhibition space at India Battery International Show 2026. Submit an inquiry for stall availability — 9 sqm, 18 sqm, 27 sqm, 36 sqm, or custom raw space.",
  path: "/exhibit/book-stall",
});

const BENEFITS = [
  "3 days of focused B2B exhibition in front of India's battery ecosystem",
  "Shell scheme and raw space options to suit your needs",
  "Company listing in the official show directory (print & digital)",
  "Listing and profile on the India Battery International Show website",
  "Exhibitor badges for your team",
  "Access to the B2B matchmaking programme",
  "Invitation to exhibitor networking sessions",
  "Access to networking sessions and industry roundtables",
  "Social media promotion via official show channels",
  "Co-location with India EV International Show for expanded buyer access",
];

export default function BookStallPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Exhibit", href: "/exhibit" },
              { label: "Book a Stall" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Reserve Your Exhibition Space
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Submit your inquiry to secure your space at India Battery International Show 2026.
              Our expo team will contact you with stall availability, pricing, and booking details.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Benefits */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Benefits */}
            <div>
              <SectionHeading
                label="Why Exhibit"
                title="What You Get as an Exhibitor"
                align="left"
                className="mb-8"
              />
              <ul className="space-y-3">
                {BENEFITS.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                    <span className="text-text-secondary text-sm leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Form */}
            <div className="bg-brand-elevated border border-brand-border rounded-xl p-6 lg:p-8">
              <h2 className="font-syne font-bold text-xl text-white mb-6">Exhibitor Inquiry</h2>
              <ExhibitorInquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Stall Sizes */}
      <section className="py-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Space Options"
            title="Available Stall Sizes"
            subtitle="Choose from a range of stall sizes or enquire about a custom raw space layout. Our team will advise on the best fit."
            className="mb-8"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {STALL_SIZES.map((size) => (
              <div
                key={size}
                className="p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-red/40 transition-colors text-center"
              >
                <span className="font-syne font-semibold text-white text-base">{size}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-text-muted text-sm mt-6">
            Contact our team to discuss availability, layout options, and pricing.
          </p>
        </div>
      </section>

      {/* Contacts */}
      <section className="py-16 bg-brand-surface border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Get in Touch"
            title="Speak to Our Expo Team"
            subtitle="Our team is ready to answer your questions about stall availability, pricing, and booking."
            className="mb-8"
          />
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {CONTACTS.map((c) => (
              <ContactCard key={c.email} {...c} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
