import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EXHIBITOR_CATEGORIES, STALL_SIZES } from "@/lib/constants/exhibitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
  TrendingUp, Building2, Users, Eye, Network, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Exhibit at India Battery International Show 2026 | Battery & Energy Storage Exhibition India",
  description:
    "Showcase your battery, energy storage, BMS, recycling, or charging technology at India Battery International Show 2026. Connect with OEMs, fleet operators, utilities, investors, and buyers across India.",
  path: "/exhibit",
});

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
};

const SUB_PAGES = [
  {
    href: "/exhibit/why-exhibit",
    title: "Why Exhibit",
    desc: "Understand the business value of exhibiting — lead generation, brand visibility, buyer access, and partnership opportunities.",
    accent: "red",
  },
  {
    href: "/exhibit/exhibitor-profile",
    title: "Exhibitor Profile",
    desc: "See which companies and sectors are the ideal fit for exhibiting at India Battery International Show 2026.",
    accent: "cyan",
  },
  {
    href: "/exhibit/book-stall",
    title: "Book a Stall",
    desc: "Submit your exhibitor inquiry to reserve your space at India's dedicated battery and energy storage exhibition.",
    accent: "blue",
  },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Generate Qualified Leads",
    desc: "Meet procurement heads, technical directors, fleet managers, and R&D decision-makers specifically seeking battery and energy storage solutions.",
    accent: "red",
  },
  {
    icon: Rocket,
    title: "Launch Your Products",
    desc: "Use the show floor as a dedicated product launch platform to debut new technologies, solutions, or partnerships to a targeted industry audience.",
    accent: "cyan",
  },
  {
    icon: Eye,
    title: "Build Brand Visibility",
    desc: "Position your brand prominently within India's battery, EV power, and energy storage ecosystem in front of the entire value chain.",
    accent: "red",
  },
  {
    icon: Building2,
    title: "Access Serious Buyers",
    desc: "Direct access to automotive OEMs, EV manufacturers, energy companies, utility firms, DISCOM procurement teams, and fleet operators.",
    accent: "cyan",
  },
  {
    icon: Network,
    title: "Build Partnerships",
    desc: "Identify strategic partners, technology collaborators, licensing opportunities, and joint-venture prospects across three days of structured networking.",
    accent: "red",
  },
  {
    icon: Users,
    title: "Explore Distributor Channels",
    desc: "Connect with system integrators, distributors, value-added resellers, and regional channel partners across India.",
    accent: "cyan",
  },
];

export default function ExhibitPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Exhibit" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Exhibit at India Battery International Show 2026
            </h1>
            <p className="mt-4 text-brand-red font-inter font-semibold text-lg">
              Be Part of India&apos;s Dedicated Battery B2B Platform
            </p>
            <p className="mt-4 text-text-secondary text-lg leading-relaxed">
              India Battery International Show 2026 brings together the entire battery and energy
              storage value chain at {"{EVENT.venue.name}"} in Pune. Three days of exhibition,
              product showcases, and structured B2B business meetings designed exclusively for this sector.
            </p>
          </div>
        </div>
      </section>

      {/* Sub-page Navigation Cards */}
      <section className="py-16 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {SUB_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className={`group p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-${page.accent}/40 transition-all duration-200 hover:shadow-card-dark flex flex-col`}
              >
                <h2 className={`font-syne font-bold text-xl text-white group-hover:text-brand-${page.accent} transition-colors`}>
                  {page.title}
                </h2>
                <p className="mt-3 text-text-secondary text-sm leading-relaxed flex-1">{page.desc}</p>
                <div className={`mt-5 flex items-center gap-1.5 text-brand-${page.accent} text-sm font-inter font-semibold`}>
                  Explore <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Exhibitor Benefits"
            title="Why Exhibit at India Battery International Show"
            subtitle="Every element of the show is designed to create genuine business outcomes for exhibitors."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={i}
                  className={`group p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-${b.accent}/40 transition-all duration-200`}
                >
                  <div className={`w-10 h-10 mb-4 rounded-lg bg-brand-${b.accent}/10 flex items-center justify-center group-hover:bg-brand-${b.accent}/20 transition-colors`}>
                    <Icon className={`w-5 h-5 text-brand-${b.accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="font-syne font-semibold text-white text-base mb-2">{b.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exhibitor Categories */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Exhibitor Sectors"
            title="Who Should Exhibit"
            subtitle="India Battery International Show 2026 is relevant to every company operating in the battery and energy storage value chain."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXHIBITOR_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Battery;
              return (
                <div
                  key={cat.id}
                  className="group p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-cyan/40 transition-all duration-200 flex gap-4 items-start"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                    <Icon className="w-5 h-5 text-brand-cyan" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-syne font-semibold text-white text-sm mb-1">{cat.label}</h3>
                    <p className="text-text-muted text-xs leading-relaxed">{cat.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stall Sizes */}
      <section className="py-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Space Options"
            title="Stall Sizes Available"
            subtitle="Select a stall size that fits your exhibition needs. Our team will guide you through options and availability."
            className="mb-8"
          />
          <div className="flex flex-wrap gap-3 justify-center">
            {STALL_SIZES.map((size) => (
              <span
                key={size}
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-brand-elevated border border-brand-border text-text-secondary font-inter font-medium text-sm hover:border-brand-red/40 hover:text-white transition-colors"
              >
                {size}
              </span>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/exhibit/book-stall"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-red hover:bg-red-700 text-white font-inter font-semibold rounded-md transition-all duration-200 hover:shadow-red-glow"
            >
              Reserve Your Exhibition Space
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
