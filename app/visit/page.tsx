import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { VISITOR_CATEGORIES } from "@/lib/constants/visitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = generatePageMetadata({
  title: "Visit India Battery International Show 2026 | Battery, EV & Energy Storage Technologies",
  description:
    "Attend India Battery International Show 2026 in Pune — discover the latest battery technologies, energy storage systems, BMS, charging solutions, recycling technologies, and connect with India's battery ecosystem.",
  path: "/visit",
});

const WHAT_YOULL_FIND = [
  {
    title: "Battery Technology Exhibition",
    desc: "Explore the latest in lithium-ion, LFP, NMC, solid-state, and next-generation cell chemistries. See battery packs, modules, and integrated systems across multiple form factors and applications.",
    accent: "red",
  },
  {
    title: "Energy Storage Systems",
    desc: "Discover grid-scale BESS, hybrid renewable storage, microgrid solutions, commercial and industrial energy storage systems from leading developers and integrators.",
    accent: "cyan",
  },
  {
    title: "Battery Recycling & Second-Life",
    desc: "Meet companies offering end-of-life battery management, hydrometallurgical and pyrometallurgical recycling processes, and second-life battery repurposing solutions.",
    accent: "blue",
  },
  {
    title: "BMS, Software & Diagnostics",
    desc: "Evaluate hardware and software BMS solutions, battery analytics platforms, AI-driven monitoring, digital twin systems, and predictive maintenance tools.",
    accent: "red",
  },
  {
    title: "Charging & Power Electronics",
    desc: "Review EV charging infrastructure, fast chargers, bi-directional chargers, V2G systems, power converters, and charging management platforms.",
    accent: "cyan",
  },
  {
    title: "Manufacturing Equipment",
    desc: "See battery manufacturing technology — electrode coating lines, cell assembly equipment, formation systems, quality control and testing machinery.",
    accent: "blue",
  },
  {
    title: "Industry Showcases",
    desc: "Explore live technology showcases covering battery chemistry, EV pack design, safety systems, recycling, materials, thermal management, and BMS demonstrations.",
    accent: "red",
  },
  {
    title: "Networking & B2B Meetings",
    desc: "Participate in structured B2B matchmaking, networking events, and industry roundtables across three days of focused industry engagement.",
    accent: "cyan",
  },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Visit" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Visit India Battery International Show 2026
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Three days dedicated to batteries, energy storage, EV power, and the full ecosystem
              that supports India&apos;s clean energy transition. Source suppliers, evaluate technologies,
              engage with live technology showcases, and meet the people shaping India&apos;s battery future.
            </p>
            <div className="mt-8">
              <Link
                href="/visit/register"
                className="inline-flex items-center justify-center px-8 py-4 border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark font-inter font-semibold rounded-md transition-all duration-200"
              >
                Register as Visitor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Attend */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Why Attend"
                title="What You Will Discover"
                align="left"
              />
              <div className="mt-6 space-y-4 text-text-secondary text-base leading-relaxed">
                <p>
                  India Battery International Show 2026 is a focused, business-purpose exhibition
                  built entirely for the battery, EV power, and energy storage sector. Whether you
                  are sourcing battery systems for a fleet, evaluating energy storage for a renewable
                  project, or researching the latest recycling technologies, every exhibitor at the
                  show is relevant to your sourcing priorities.
                </p>
                <p>
                  The show combines a comprehensive exhibition floor with structured B2B matchmaking, live technology demonstrations, and dedicated networking sessions — giving visitors multiple ways to engage and build the connections that matter for their business.
                </p>
                <p>
                  Co-located with India EV International Show, the combined event provides access
                  to both the battery technology and electric vehicle ecosystem in a single visit.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Days of Exhibition", value: "3" },
                { label: "Concurrent Industry Shows", value: "2" },
                { label: "Exhibitor Sector Categories", value: "15+" },
                { label: "B2B Networking Platform", value: "Yes" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 bg-brand-elevated border border-brand-border rounded-xl text-center"
                >
                  <div className={`font-syne font-bold text-3xl mb-2 ${i % 2 === 0 ? "text-brand-red" : "text-brand-cyan"}`}>
                    {item.value}
                  </div>
                  <div className="text-text-secondary text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Find */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Show Floor"
            title="What You Will Find at the Show"
            subtitle="Every area of the show floor is dedicated to battery and energy storage technology — from cells to systems, from manufacturing to recycling."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHAT_YOULL_FIND.map((item, i) => (
              <div
                key={i}
                className={`group p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-${item.accent}/40 transition-all duration-200`}
              >
                <div
                  className={`w-1.5 h-8 rounded-full mb-4 bg-brand-${item.accent}`}
                  aria-hidden="true"
                />
                <h3 className="font-syne font-semibold text-white text-sm mb-2">{item.title}</h3>
                <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visitor Categories */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Who Should Visit"
            title="India's Battery Ecosystem — All in One Place"
            subtitle="India Battery International Show 2026 is relevant to every professional, company, and institution involved in batteries, EV power, and energy storage."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VISITOR_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="group p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-blue/40 transition-all duration-200"
              >
                <h3 className="font-syne font-semibold text-white text-sm mb-2">{cat.label}</h3>
                <p className="text-text-secondary text-xs leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/visit/register"
              className="inline-flex items-center justify-center px-8 py-4 border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark font-inter font-semibold rounded-md transition-all duration-200"
            >
              Register as Visitor
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
