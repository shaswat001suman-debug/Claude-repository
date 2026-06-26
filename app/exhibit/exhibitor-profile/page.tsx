import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EXHIBITOR_CATEGORIES } from "@/lib/constants/exhibitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
} from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Exhibitor Profile | India Battery International Show 2026",
  description:
    "Find out which companies and sectors should exhibit at India Battery International Show 2026 — battery manufacturers, BMS providers, ESS companies, recycling firms, testing labs, startups, and more.",
  path: "/exhibit/exhibitor-profile",
});

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
};

export default function ExhibitorProfilePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Exhibit", href: "/exhibit" },
              { label: "Exhibitor Profile" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Who Should Exhibit
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              India Battery International Show 2026 is designed for every company operating in the
              battery, energy storage, and adjacent technology ecosystem. From cell manufacturers to
              testing laboratories, from AI diagnostics companies to recycling ventures — if your
              business serves the battery value chain, this show is for you.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              label="Exhibitor Community"
              title="A Diverse Exhibitor Ecosystem"
              align="left"
            />
            <div className="mt-6 space-y-4 text-text-secondary text-base leading-relaxed">
              <p>
                India Battery International Show 2026 brings together a carefully curated exhibitor
                community spanning the entire battery value chain. The show is not limited to cell
                manufacturers alone — it covers every technology, material, system, and service that
                is part of how batteries are designed, manufactured, integrated, managed, recycled,
                and deployed.
              </p>
              <p>
                This breadth means visitors to the show can meet every type of supplier or technology
                partner relevant to their business — which in turn means exhibitors encounter a buyer
                pool that spans OEMs, utilities, fleet operators, industrial companies, and government
                procurement bodies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXHIBITOR_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Battery;
              return (
                <div
                  key={cat.id}
                  className="group p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-cyan/40 transition-all duration-200 hover:shadow-card-dark"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                      <Icon className="w-6 h-6 text-brand-cyan" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-syne font-semibold text-white text-base mb-2">{cat.label}</h2>
                      <p className="text-text-secondary text-sm leading-relaxed">{cat.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-surface border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-syne font-bold text-2xl text-white mb-4">Does Your Company Fit?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            If your products, solutions, or services serve the battery and energy storage ecosystem,
            we want to hear from you. Reserve your exhibition space today.
          </p>
          <Link
            href="/exhibit/book-stall"
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-red hover:bg-red-700 text-white font-inter font-semibold rounded-md transition-all duration-200 hover:shadow-red-glow"
          >
            Book a Stall
          </Link>
        </div>
      </section>
    </>
  );
}
