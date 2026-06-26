import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { MapPin, CalendarDays, Building2 } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "About India Battery International Show 2026 | Battery & Energy Storage Exhibition",
  description:
    "India Battery International Show 2026 is a dedicated B2B platform for advanced batteries, energy storage systems, recycling, BMS, and the entire battery ecosystem — held in Pune, 02–03–04 October 2026.",
  path: "/about",
});

const SECTORS = [
  "Advanced Batteries",
  "Battery Cells",
  "Battery Packs",
  "Battery Management Systems (BMS)",
  "Energy Storage Systems",
  "Battery Recycling",
  "Second-Life Batteries",
  "Charging Technology",
  "Power Electronics",
  "Battery Materials",
  "Thermal Management",
  "Testing & Certification",
  "Manufacturing Equipment",
  "AI / Software / Diagnostics",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About the Show" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              About India Battery International Show 2026
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              {EVENT.description}
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                label="The Show"
                title="A Dedicated B2B Platform for India's Battery Ecosystem"
                align="left"
              />
              <div className="mt-6 space-y-5 text-text-secondary text-base leading-relaxed">
                <p>
                  India Battery International Show 2026 is a focused, business-first trade exhibition
                  dedicated entirely to the battery, EV power, energy storage, and
                  charging technology sector. Held at {EVENT.venue.name} in {EVENT.venue.city} from{" "}
                  {EVENT.dates.display}, it is designed to bring the entire battery value chain
                  together in one purposeful space.
                </p>
                <p>
                  The show connects manufacturers, technology providers, system integrators, OEMs,
                  fleet operators, utilities, government bodies, investors, and researchers — all
                  engaged in the battery and energy storage ecosystem — for three days of exhibition, product showcases, and structured B2B networking.
                </p>
                <p>
                  Unlike multi-industry trade shows, India Battery International Show is purpose-built
                  for this sector. Every exhibitor, every visitor, every showcase is
                  relevant to batteries, energy storage, and the adjacent technologies that power
                  India&apos;s EV and clean energy transition.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-brand-elevated border border-brand-border rounded-xl">
                <h3 className="font-syne font-semibold text-white text-lg mb-4">Event Details</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CalendarDays className="w-5 h-5 text-brand-red mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wide mb-0.5">Dates</p>
                      <p className="text-white font-inter font-medium">{EVENT.dates.display}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-red mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wide mb-0.5">Venue</p>
                      <address className="not-italic text-white font-inter font-medium text-sm leading-snug">
                        {EVENT.venue.name}<br />
                        {EVENT.venue.area}<br />
                        {EVENT.venue.city}, {EVENT.venue.state}
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-brand-red mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wide mb-0.5">Organised By</p>
                      <p className="text-white font-inter font-medium">{EVENT.organizer.name}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-brand-border">
                    <p className="text-text-muted text-xs uppercase tracking-wide mb-1">Concurrent Shows</p>
                    <p className="text-brand-green font-inter font-medium text-sm">India EV International Show · India Solar International Show</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why the Show Exists */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why This Show"
            title="India Needs a Focused Battery B2B Platform"
            subtitle="As EV adoption accelerates and energy storage deployment scales, the need for a single, dedicated platform connecting every part of the battery value chain has never been greater."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "A Growing Ecosystem with No Dedicated Forum",
                body: "India's battery sector spans cell production, pack integration, BMS development, recycling, and grid-scale storage. These segments have historically been scattered across general-purpose trade shows. India Battery International Show changes that by creating a vertical-specific platform for this entire value chain.",
              },
              {
                title: "Connecting Buyers and Sellers in One Place",
                body: "OEMs, fleet operators, utilities, and industrial buyers need direct access to battery manufacturers, technology providers, and system integrators. The show creates that direct access across three full days of exhibition and structured meetings.",
              },
              {
                title: "Supporting India's Clean Energy Transition",
                body: "India's energy transition — from EV adoption to renewable energy integration and grid storage — requires informed procurement, technology transfer, and investment. This show accelerates those connections by bringing the right stakeholders together.",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-red/40 transition-colors">
                <div className="w-2 h-8 bg-brand-red rounded-full mb-4" aria-hidden="true" />
                <h3 className="font-syne font-semibold text-white text-base mb-3">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Covered */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Coverage"
            title="Sectors Covered at the Show"
            subtitle="India Battery International Show 2026 spans the full spectrum of battery, energy storage, and adjacent technologies."
            className="mb-12"
          />
          <div className="flex flex-wrap gap-3">
            {SECTORS.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-elevated border border-brand-border text-text-secondary font-inter text-sm hover:border-brand-cyan/40 hover:text-white transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mr-2.5 shrink-0" aria-hidden="true" />
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
