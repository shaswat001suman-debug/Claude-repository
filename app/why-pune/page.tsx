import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { MapPin, CalendarDays } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Why Pune for India Battery International Show 2026 | Battery & EV Industry Hub",
  description:
    "Pune is strategically positioned as the ideal venue for India Battery International Show 2026 — home to India's automotive manufacturing corridor, engineering talent, and a growing EV and energy storage ecosystem.",
  path: "/why-pune",
});

const ADVANTAGES = [
  {
    number: "01",
    title: "Automotive & Industrial Hub",
    accent: "red",
    body: [
      "Pune and its twin city Pimpri-Chinchwad form one of India's most concentrated automotive manufacturing corridors. Major OEMs, Tier-1 and Tier-2 automotive suppliers, and industrial manufacturers are based in or near this region.",
      "The proximity of the Auto Cluster Exhibition Center to this ecosystem means that buyers — procurement managers, R&D teams, and production engineers at vehicle manufacturers and industrial companies — can attend the show with minimal travel. For exhibitors, this represents direct access to a concentrated base of potential customers in a single visit.",
      "The Pimpri-Chinchwad Manufacturing Corridor hosts hundreds of industrial units in automotive components, electronics, and precision engineering — sectors that are increasingly integrating battery and energy storage technology into their products and operations.",
    ],
  },
  {
    number: "02",
    title: "Engineering & R&D Ecosystem",
    accent: "cyan",
    body: [
      "Pune has a long-established reputation as India's engineering city. It hosts a dense cluster of research institutions, engineering colleges, defence research laboratories, and private R&D centres. This creates a strong talent pipeline and an audience of technically sophisticated professionals who engage meaningfully with battery and energy storage technology.",
      "Research institutions and university departments in the region are increasingly active in battery science, materials research, and EV systems — bringing academic and innovation activity that complements the commercial exhibition. For companies looking to connect with engineering talent, research collaborators, or innovation partners, Pune provides direct access.",
      "The city's engineering culture also means that the visitor base is technically informed — making the show particularly effective for exhibitors showcasing complex systems, advanced materials, or cutting-edge manufacturing processes.",
    ],
  },
  {
    number: "03",
    title: "Energy & EV Adoption",
    accent: "blue",
    body: [
      "Corporate and industrial EV adoption in Pune is growing across multiple segments. Fleet operators, logistics companies, delivery services, and manufacturing plants in the region are at various stages of transitioning vehicle fleets to electric. This makes the Pune area a live market for battery systems, charging infrastructure, and fleet management solutions.",
      "The region also has significant interest in energy storage — both for industrial power reliability and for integrating renewable energy sources. Corporate campuses, manufacturing facilities, and commercial buildings are actively evaluating battery energy storage systems as grid dependency costs rise.",
      "Co-locating India Battery International Show with India EV International Show further amplifies this relevance — the combined event addresses both the vehicle and the energy storage sides of India's clean energy transition from one venue.",
    ],
  },
  {
    number: "04",
    title: "Business Access",
    accent: "red",
    body: [
      "Pune sits at the intersection of multiple business communities relevant to battery and energy storage — automotive OEMs, component manufacturers, fleet operators, research institutions, and increasingly, clean-tech startups and investors.",
      "The city's proximity to Mumbai — India's financial capital — means investors, fund managers, and corporate decision-makers can attend the show without extended travel. Pune Airport provides direct connections to major Indian cities, and the city's hotel and hospitality infrastructure is well-established for multi-day business events.",
      "For exhibitors from outside Maharashtra, Pune provides efficient access to the western India market — home to a large concentration of industrial buyers, automotive companies, and energy consumers. For international exhibitors, Pune's infrastructure supports productive business visits.",
    ],
  },
];

export default function WhyPunePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Why Pune" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Why Pune
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Pune brings together automotive manufacturing, engineering research, and a strong
              industrial ecosystem — making it the ideal location for India Battery International
              Show 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {ADVANTAGES.map((item, i) => (
            <div key={i} className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-1">
                <span
                  className={`font-syne font-bold text-4xl ${
                    item.accent === "cyan"
                      ? "text-brand-cyan/30"
                      : item.accent === "blue"
                      ? "text-brand-blue/30"
                      : "text-brand-red/30"
                  }`}
                >
                  {item.number}
                </span>
              </div>
              <div className="lg:col-span-3">
                <div
                  className={`w-1 h-10 rounded-full mb-4 ${
                    item.accent === "cyan"
                      ? "bg-brand-cyan"
                      : item.accent === "blue"
                      ? "bg-brand-blue"
                      : "bg-brand-red"
                  }`}
                  aria-hidden="true"
                />
                <h2 className="font-syne font-bold text-2xl text-white">{item.title}</h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                {item.body.map((para, j) => (
                  <p key={j} className="text-text-secondary text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Venue */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Event Venue"
            title={EVENT.venue.name}
            subtitle={`Located in ${EVENT.venue.area}, ${EVENT.venue.city} — at the heart of India's automotive and industrial belt.`}
            className="mb-10"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-brand-elevated border border-brand-border rounded-xl">
              <MapPin className="w-6 h-6 text-brand-red mb-4" aria-hidden="true" />
              <h3 className="font-syne font-semibold text-white mb-3">Full Address</h3>
              <address className="not-italic text-text-secondary text-sm leading-relaxed">
                {EVENT.venue.name}<br />
                {EVENT.venue.area}<br />
                {EVENT.venue.city}, {EVENT.venue.state}<br />
                {EVENT.venue.country}
              </address>
            </div>
            <div className="p-6 bg-brand-elevated border border-brand-border rounded-xl">
              <CalendarDays className="w-6 h-6 text-brand-cyan mb-4" aria-hidden="true" />
              <h3 className="font-syne font-semibold text-white mb-3">Event Dates</h3>
              <p className="text-text-secondary text-sm">{EVENT.dates.display}</p>
              <p className="text-text-muted text-xs mt-2">3 days of exhibition, B2B networking, and showcases</p>
            </div>
            <div className="p-6 bg-brand-elevated border border-brand-border rounded-xl">
              <div className="w-6 h-6 text-brand-blue mb-4 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6 text-brand-blue" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="font-syne font-semibold text-white mb-3">How to Reach</h3>
              <ul className="text-text-secondary text-sm space-y-1.5">
                <li>Pune Airport (Lohegaon) — approx. 25–30 km</li>
                <li>Chinchwad Railway Station — nearest major rail</li>
                <li>Well connected by road from Mumbai & Nashik</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
