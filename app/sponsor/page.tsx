import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { CONTACTS } from "@/lib/constants/event";
import { SPONSOR_TIERS } from "@/lib/constants/sponsors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/ui/ContactCard";
import { SponsorInquiryForm } from "@/components/forms/SponsorInquiryForm";
import { Eye, Users, Zap, Globe, Network, Handshake } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Sponsor India Battery International Show 2026 | Battery & EV Industry Branding Opportunities",
  description:
    "Partner with India Battery International Show 2026 — reach battery manufacturers, OEMs, fleet operators, utilities, investors, and policymakers across India's battery and energy storage ecosystem.",
  path: "/sponsor",
});

const SPONSORSHIP_BENEFITS = [
  {
    icon: Eye,
    title: "Brand Association",
    desc: "Associate your brand with India's dedicated battery and energy storage B2B platform, gaining recognition among every company in the sector.",
    accent: "red",
  },
  {
    icon: Users,
    title: "Targeted Audience",
    desc: "Reach a pre-qualified audience of battery manufacturers, OEMs, fleet operators, utilities, investors, and government stakeholders — no wasted reach.",
    accent: "cyan",
  },
  {
    icon: Zap,
    title: "Product Positioning",
    desc: "Position your products and solutions directly in front of the decision-makers who specify, procure, and deploy battery and energy storage technology.",
    accent: "blue",
  },
  {
    icon: Globe,
    title: "Media Coverage",
    desc: "Benefit from the show's media outreach, digital presence, and trade media coverage — amplifying your brand visibility beyond the event itself.",
    accent: "red",
  },
  {
    icon: Network,
    title: "Networking Access",
    desc: "Premium access to exhibitor and VIP networking events, enabling your team to build relationships with industry leaders across three days.",
    accent: "cyan",
  },
  {
    icon: Handshake,
    title: "B2B Matchmaking Visibility",
    desc: "Sponsored brands receive priority visibility within the B2B matchmaking programme — ensuring your company is visible to every participant seeking partnerships.",
    accent: "blue",
  },
];

export default function SponsorPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Sponsor" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Partner with India Battery International Show 2026
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Comprehensive sponsorship opportunities designed to maximise your brand&apos;s reach,
              visibility, and business impact across India&apos;s battery, EV power, and energy storage
              ecosystem. Reach the entire value chain — from cell manufacturers to system integrators,
              from fleet operators to policymakers — in a single, focused platform.
            </p>
          </div>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Sponsorship Value"
            title="Why Sponsor India Battery International Show"
            subtitle="India Battery International Show 2026 delivers a precisely targeted audience of battery and energy storage decision-makers across India."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPONSORSHIP_BENEFITS.map((b, i) => {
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

      {/* Sponsor Tiers */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Partnership Options"
            title="Sponsorship Packages"
            subtitle="A comprehensive range of sponsorship tiers — from title sponsorship to category-specific partnerships — providing options for every budget and objective."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPONSOR_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`p-6 rounded-xl border transition-all duration-200 ${
                  tier.highlight
                    ? "bg-brand-red/5 border-brand-red/40 hover:border-brand-red/70 shadow-md"
                    : "bg-brand-elevated border-brand-border hover:border-brand-blue/40"
                }`}
              >
                {tier.highlight && (
                  <span className="inline-block text-xs text-brand-red font-inter font-bold uppercase tracking-widest mb-3">
                    Premium
                  </span>
                )}
                <h3 className={`font-syne font-bold text-lg mb-2 ${tier.highlight ? "text-white" : "text-white"}`}>
                  {tier.label}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">{tier.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-text-muted text-sm mt-8">
            Contact our team for detailed sponsorship packages, pricing, and availability.
          </p>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                label="Get in Touch"
                title="Request Sponsorship Details"
                align="left"
                subtitle="Tell us about your organisation and sponsorship interest. Our team will send you a detailed sponsorship deck with package options and pricing."
              />
              <div className="mt-8 grid sm:grid-cols-1 gap-5">
                {CONTACTS.map((c) => (
                  <ContactCard key={c.email} {...c} />
                ))}
              </div>
            </div>
            <div className="bg-brand-elevated border border-brand-border rounded-xl p-6 lg:p-8">
              <h2 className="font-syne font-bold text-xl text-white mb-6">Sponsorship Inquiry</h2>
              <SponsorInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
