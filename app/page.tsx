import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
  Users, Lightbulb, Trophy, Network, TrendingUp, Building2, MapPin, CalendarDays,
  Search, Handshake, ClipboardList, UserCheck, Presentation, Star, Microscope,
  CircleDollarSign, GraduationCap, ArrowRight, CheckCircle2, ChevronRight,
} from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { ContactCard } from "@/components/ui/ContactCard";
import { FadeUp } from "@/components/ui/FadeUp";
import { SAFE_STATS, CONTACTS, EVENT, LOGOS } from "@/lib/constants/event";
import { EXHIBITOR_CATEGORIES } from "@/lib/constants/exhibitors";
import { VISITOR_CATEGORIES } from "@/lib/constants/visitors";
import { SPONSOR_TIERS } from "@/lib/constants/sponsors";
import { generatePageMetadata } from "@/lib/utils/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "India Battery International Show 2026 | Advanced Batteries, Energy Storage & EV Power",
  description:
    "India Battery International Show 2026 — 02–03–04 October, Pune. India's dedicated B2B platform for advanced batteries, EV power systems, energy storage, recycling, BMS, and charging technologies.",
  path: "/",
});

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Battery, Layers, Cpu, FlaskConical, Zap, RefreshCw, Plug, ShieldCheck,
  Thermometer, Settings, BarChart3, BookOpen, Rocket, Briefcase, Globe,
};

const EVENT_HIGHLIGHTS = [
  { icon: Battery, title: "Technology Showcase", desc: "Comprehensive exhibition of battery cells, packs, BMS, ESS, and next-generation battery technologies." },
  { icon: Zap, title: "Energy Storage Systems", desc: "Grid-scale storage, hybrid systems, stationary ESS, and microgrid solutions from across the sector." },
  { icon: Handshake, title: "B2B Matchmaking", desc: "Structured business meetings connecting exhibitors with OEMs, fleet operators, utilities, and industrial buyers." },
  { icon: Settings, title: "Live Demonstrations", desc: "Hands-on demos of battery assembly, testing, thermal management, and recycling operations." },
  { icon: Users, title: "Industry Networking", desc: "Dedicated networking sessions and roundtables for battery, EV, and energy storage professionals." },
  { icon: Trophy, title: "Innovation Awards", desc: "Recognising breakthroughs in battery technology, energy storage solutions, and clean energy innovation." },
  { icon: Rocket, title: "Startup & Innovation Zone", desc: "A dedicated zone for battery and clean-tech startups to showcase solutions and connect with investors." },
  { icon: Search, title: "Procurement & Sourcing", desc: "A focused sourcing platform connecting component manufacturers and raw material suppliers with buyers." },
];

const WHY_EXHIBIT = [
  { icon: TrendingUp, title: "Generate Qualified Leads", desc: "Meet procurement heads, R&D directors, fleet managers, and technology buyers in one place." },
  { icon: Building2, title: "Launch Products & Solutions", desc: "Debut new battery technologies and systems to a targeted, engaged industry audience." },
  { icon: Users, title: "Connect with OEMs & Utilities", desc: "Direct access to automotive OEMs, EV manufacturers, energy companies, and DISCOM buyers." },
  { icon: Globe, title: "Build Brand Visibility", desc: "Position your brand within India's battery, EV, and energy storage ecosystem." },
  { icon: Rocket, title: "Meet Investors & Partners", desc: "Access VCs, angel investors, strategic partners, and distribution channel opportunities." },
  { icon: Network, title: "Explore Distributor Channels", desc: "Identify distribution partners, system integrators, and value-added resellers." },
];

const B2B_STEPS = [
  { icon: ClipboardList, step: "01", title: "Register Your Interest", desc: "Exhibitors and qualified buyers submit their profile, product categories, and meeting preferences ahead of the show." },
  { icon: UserCheck, step: "02", title: "Get Matched", desc: "Our team reviews profiles and facilitates introductions between exhibitors and relevant buyers, OEMs, and procurement teams." },
  { icon: Presentation, step: "03", title: "Meet at the Show", desc: "Confirmed meetings take place during the three-day event — efficient, focused, and purpose-driven." },
];

const STARTUP_BENEFITS = [
  { icon: Star, title: "Showcase Your Solution", desc: "Dedicated exhibition space for early-stage and growth-stage battery and clean-tech startups." },
  { icon: CircleDollarSign, title: "Meet Investors", desc: "Connect with VCs, angel investors, and family offices actively looking at energy storage and EV technology." },
  { icon: GraduationCap, title: "Access Mentors", desc: "Engage with senior industry leaders, R&D experts, and entrepreneurs who can guide your growth." },
  { icon: Network, title: "Network with Industry", desc: "Build partnerships with OEMs, manufacturers, distributors, and technology integrators." },
];

const GALLERY_ITEMS = [
  { icon: Battery, label: "Exhibition Floor", tall: true },
  { icon: Microscope, label: "Product Showcases", tall: false },
  { icon: Users, label: "Industry Networking", tall: false },
  { icon: Settings, label: "Technology Demos", tall: true },
  { icon: Handshake, label: "Business Meetings", tall: false },
  { icon: Trophy, label: "Innovation Awards", tall: false },
];

const WHY_NOW_POINTS = [
  "Rapid growth in EV adoption across 2W, 3W, 4W, and commercial segments",
  "Expanding battery manufacturing and cell production ecosystem in India",
  "Grid-scale and distributed energy storage deployment accelerating",
  "Battery recycling and second-life solutions becoming critical infrastructure",
  "Growing focus on battery safety, testing, and standardisation",
  "Domestic manufacturing push creating deep supply chain opportunities",
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* ── Stats Band ── */}
      <section className="py-12 bg-brand-surface border-b border-brand-border" aria-label="Event statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SAFE_STATS.map((stat, i) => (
              <FadeUp key={i} delay={i * 80}>
                <StatCard value={stat.value} label={stat.label} accent={i % 2 === 0 ? "red" : "cyan"} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Now — India Battery Inflection Point ── */}
      <section className="py-20 lg:py-28 bg-brand-dark" aria-labelledby="why-now-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* Left — copy */}
            <FadeUp>
              <SectionHeading
                label="Why Now"
                title="India's Battery & Energy Storage Sector Is at an Inflection Point"
                subtitle="The transition to electric mobility, renewable integration, and energy resilience is accelerating demand for advanced battery technologies and the entire ecosystem that supports them."
                align="left"
                id="why-now-heading"
              />
              <div className="mt-8 space-y-3.5">
                {WHY_NOW_POINTS.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-text-secondary text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-brand-green font-inter font-semibold text-sm hover:gap-2.5 transition-all duration-200"
                >
                  Learn About the Show <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeUp>

            {/* Right — premium circuit visual */}
            <FadeUp delay={120}>
              <div className="relative">
                {/* Glow backdrop */}
                <div
                  className="absolute -inset-4 rounded-3xl pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(239,46,50,0.12) 0%, transparent 70%)" }}
                  aria-hidden="true"
                />

                <div className="relative bg-brand-elevated border border-brand-border rounded-2xl overflow-hidden">
                  {/* Grid texture */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />

                  {/* Circuit SVG */}
                  <svg
                    viewBox="0 0 480 320"
                    className="w-full"
                    fill="none"
                    aria-label="Battery ecosystem circuit diagram — decorative"
                    role="img"
                  >
                    {/* Main circuit traces */}
                    <path d="M40 160 H120 V80 H240 V120 H360 V160 H440" stroke="rgba(239,46,50,0.25)" strokeWidth="1.5" strokeDasharray="8 4" />
                    <path d="M40 200 H100 V260 H200 V240 H320 V280 H440" stroke="rgba(0,168,89,0.2)" strokeWidth="1.5" strokeDasharray="8 4" />
                    <path d="M200 80 V40 H380 V80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 4" />
                    <path d="M160 240 V280 H280" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

                    {/* Node dots */}
                    {[
                      [120, 80, "#EF2E32"],
                      [240, 80, "#EF2E32"],
                      [360, 160, "#EF2E32"],
                      [100, 260, "#00A859"],
                      [200, 240, "#00A859"],
                      [320, 280, "#00A859"],
                    ].map(([cx, cy, fill], i) => (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r="5" fill={fill as string} opacity="0.5" />
                        <circle cx={cx} cy={cy} r="2" fill={fill as string} />
                      </g>
                    ))}

                    {/* Central battery icon */}
                    <rect x="210" y="130" width="60" height="100" rx="8" stroke="rgba(239,46,50,0.4)" strokeWidth="1.5" fill="rgba(239,46,50,0.06)" />
                    <rect x="225" y="122" width="30" height="10" rx="3" fill="rgba(239,46,50,0.2)" />
                    <rect x="215" y="170" width="50" height="55" rx="5" fill="rgba(239,46,50,0.2)" style={{ transformOrigin: "240px 230px", transformBox: "fill-box", animation: "batteryCharge 2.5s ease-out 1s both" }} />

                    {/* Label chips */}
                    {[
                      { x: 50, y: 55, label: "Cell Manufacturing", color: "rgba(239,46,50,0.6)" },
                      { x: 330, y: 45, label: "Grid Storage", color: "rgba(0,168,89,0.6)" },
                      { x: 50, y: 270, label: "EV Battery Packs", color: "rgba(0,168,89,0.6)" },
                      { x: 360, y: 275, label: "Recycling & Recovery", color: "rgba(239,46,50,0.6)" },
                    ].map((chip, i) => (
                      <g key={i}>
                        <rect x={chip.x - 4} y={chip.y - 10} width={chip.label.length * 6 + 8} height="20" rx="4" fill="rgba(0,0,0,0.5)" stroke={chip.color} strokeWidth="0.8" />
                        <text x={chip.x} y={chip.y + 3} fill={chip.color} fontSize="9" fontFamily="monospace">{chip.label}</text>
                      </g>
                    ))}

                    {/* Pulse circles */}
                    <circle cx="240" cy="180" r="40" stroke="rgba(239,46,50,0.12)" strokeWidth="1" fill="none" style={{ animation: "glowRed 4s ease-in-out infinite" }} />
                    <circle cx="240" cy="180" r="60" stroke="rgba(239,46,50,0.06)" strokeWidth="1" fill="none" style={{ animation: "glowRed 4s ease-in-out infinite 0.5s" }} />
                  </svg>

                  {/* Bottom stats strip */}
                  <div className="relative border-t border-brand-border flex divide-x divide-brand-border">
                    {[
                      { val: "3", lbl: "Days" },
                      { val: "2", lbl: "Co-located Shows" },
                      { val: "15+", lbl: "Sector Categories" },
                    ].map((s) => (
                      <div key={s.lbl} className="flex-1 py-4 text-center">
                        <p className="font-syne font-bold text-xl text-brand-red">{s.val}</p>
                        <p className="text-text-muted text-xs font-inter mt-0.5">{s.lbl}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Show Highlights ── */}
      <section className="py-20 lg:py-28 bg-brand-surface border-y border-brand-border" aria-labelledby="highlights-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Show Highlights"
              title="What to Expect at India Battery International Show 2026"
              subtitle="A focused B2B platform built for the battery, EV power, energy storage, and charging industry."
              className="mb-14"
              id="highlights-heading"
            />
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EVENT_HIGHLIGHTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeUp key={i} delay={i * 55}>
                  <div className="group h-full relative p-6 bg-brand-elevated border border-brand-border rounded-xl transition-all duration-300 hover:border-brand-red/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] overflow-hidden">
                    {/* Top accent on hover */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                    <div className="w-11 h-11 mb-4 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red/20 transition-colors">
                      <Icon className="w-5 h-5 text-brand-red" aria-hidden="true" />
                    </div>
                    <h3 className="font-syne font-semibold text-white text-base mb-2">{item.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Who Should Exhibit ── */}
      <section className="py-20 lg:py-28 bg-brand-dark" aria-labelledby="exhibitor-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Exhibitor Sectors"
              title="Who Should Exhibit"
              subtitle="India Battery International Show 2026 welcomes manufacturers, technology providers, and innovators across the entire battery and energy storage value chain."
              className="mb-14"
              id="exhibitor-heading"
            />
          </FadeUp>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {EXHIBITOR_CATEGORIES.map((cat, i) => {
              const Icon = ICON_MAP[cat.icon] || Battery;
              return (
                <FadeUp key={cat.id} delay={i * 35}>
                  <div className="group relative p-4 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-green/40 transition-all duration-300 text-center hover:-translate-y-1">
                    {/* Number badge */}
                    <span className="absolute top-2.5 right-2.5 text-[9px] font-inter font-bold text-text-muted/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-brand-green/10 flex items-center justify-center group-hover:bg-brand-green/20 transition-colors">
                      <Icon className="w-5 h-5 text-brand-green" aria-hidden="true" />
                    </div>
                    <h3 className="font-inter font-semibold text-white text-xs leading-snug">{cat.label}</h3>
                  </div>
                </FadeUp>
              );
            })}
          </div>
          <FadeUp className="mt-10 text-center">
            <Link
              href="/exhibit/book-stall"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0"
            >
              Request Exhibitor Kit
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Why Exhibit ── */}
      <section className="py-20 lg:py-28 bg-brand-surface border-y border-brand-border" aria-labelledby="why-exhibit-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">
            <FadeUp>
              <SectionHeading
                label="For Exhibitors"
                title="Why Exhibit at India Battery International Show"
                subtitle="India Battery International Show 2026 is built for business. Every element is designed to help exhibitors generate leads, build partnerships, and grow market presence."
                align="left"
                id="why-exhibit-heading"
              />

              {/* Metrics strip */}
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { val: "3", lbl: "Days" },
                  { val: "15+", lbl: "Sectors" },
                  { val: "B2B", lbl: "Focused" },
                ].map((m) => (
                  <div key={m.lbl} className="flex items-center gap-2 px-4 py-2 bg-brand-elevated border border-brand-border rounded-lg">
                    <span className="font-syne font-bold text-brand-red text-lg">{m.val}</span>
                    <span className="text-text-muted text-xs font-inter">{m.lbl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/exhibit/book-stall"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0"
                >
                  Book Your Stall
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/exhibit/why-exhibit"
                  className="inline-flex items-center justify-center px-7 py-3.5 border border-brand-border text-text-secondary hover:text-white hover:border-white/40 font-inter font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Explore Benefits
                </Link>
              </div>
            </FadeUp>

            <div className="grid sm:grid-cols-2 gap-4">
              {WHY_EXHIBIT.map((item, i) => {
                const Icon = item.icon;
                return (
                  <FadeUp key={i} delay={i * 65}>
                    <div className="group h-full p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-red/40 transition-all duration-300 hover:-translate-y-1">
                      <div className="w-10 h-10 mb-3 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red/20 transition-colors">
                        <Icon className="w-5 h-5 text-brand-red" aria-hidden="true" />
                      </div>
                      <h3 className="font-syne font-semibold text-white text-sm mb-1.5">{item.title}</h3>
                      <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Visitor Profile ── */}
      <section className="py-20 lg:py-28 bg-brand-dark" aria-labelledby="visitor-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Who Should Visit"
              title="India's Battery Industry in One Place"
              subtitle="India Battery International Show 2026 brings together every segment of the battery, EV, and energy storage ecosystem under one roof."
              className="mb-14"
              id="visitor-heading"
            />
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VISITOR_CATEGORIES.map((cat, i) => (
              <FadeUp key={cat.id} delay={i * 50}>
                <div className="group h-full p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-green/40 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-syne font-semibold text-white text-sm mb-1.5">{cat.label}</h3>
                      <p className="text-text-secondary text-xs leading-relaxed">{cat.description}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp className="mt-8 text-center">
            <Link
              href="/visit/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-dark font-inter font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Register as Visitor
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── B2B Matchmaking ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-y border-brand-border" aria-labelledby="matchmaking-heading">
        <div className="absolute inset-0 bg-brand-surface" aria-hidden="true" />
        <div className="absolute inset-0 bg-grid-pattern opacity-15" aria-hidden="true" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 30% 60%, rgba(0,168,89,0.1) 0%, transparent 55%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="B2B Matchmaking"
              title="Purpose-Built Business Connections"
              subtitle="India Battery International Show 2026 includes a structured B2B matchmaking programme to help exhibitors and buyers make the most of their time at the show."
              className="mb-16"
              id="matchmaking-heading"
            />
          </FadeUp>

          <div className="grid sm:grid-cols-3 gap-6 relative">
            {/* Connector line — desktop */}
            <div
              className="hidden sm:block absolute top-11 left-[16.5%] right-[16.5%] h-px"
              style={{ background: "linear-gradient(90deg, rgba(0,168,89,0.1), rgba(0,168,89,0.5), rgba(0,168,89,0.1))" }}
              aria-hidden="true"
            />

            {B2B_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <FadeUp key={step.step} delay={i * 120}>
                  <div className="group relative flex flex-col items-center text-center p-7 bg-brand-elevated border border-brand-border rounded-2xl hover:border-brand-green/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
                    <div className="w-16 h-16 mb-5 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center relative z-10 transition-colors group-hover:bg-brand-green/20">
                      <Icon className="w-7 h-7 text-brand-green" aria-hidden="true" />
                    </div>
                    <span className="text-brand-green text-[11px] font-inter font-bold uppercase tracking-[0.2em] mb-2">{step.step}</span>
                    <h3 className="font-syne font-semibold text-white text-base mb-3">{step.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          <FadeUp className="mt-10 text-center">
            <Link
              href="/visit/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-dark font-inter font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Express Interest in B2B Meetings
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Startup & Innovation Zone ── */}
      <section className="py-20 lg:py-28 bg-brand-dark relative overflow-hidden" aria-labelledby="startup-heading">
        {/* Subtle green tint */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(0,168,89,0.06) 0%, transparent 60%)" }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">

            <FadeUp>
              <SectionHeading
                label="Startup Zone"
                title="Startup & Innovation Zone"
                subtitle="A dedicated space within India Battery International Show 2026 for early-stage and growth-stage startups working on battery technology, energy storage, EV components, and clean-tech solutions."
                align="left"
                id="startup-heading"
              />

              <div className="mt-8 space-y-3.5">
                {[
                  "Subsidised exhibition space for qualifying startups",
                  "Dedicated investor and mentor interactions",
                  "Visibility in show collateral and digital channels",
                  "Peer networking with fellow founders and innovators",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-text-secondary text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/exhibit/book-stall"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0"
                >
                  Apply for Startup Zone
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeUp>

            <div className="grid sm:grid-cols-2 gap-4">
              {STARTUP_BENEFITS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <FadeUp key={i} delay={i * 80}>
                    <div className="group h-full p-5 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-green/40 transition-all duration-300 hover:-translate-y-1">
                      <div className="w-10 h-10 mb-3 rounded-xl bg-brand-green/10 flex items-center justify-center group-hover:bg-brand-green/20 transition-colors">
                        <Icon className="w-5 h-5 text-brand-green" aria-hidden="true" />
                      </div>
                      <h3 className="font-syne font-semibold text-white text-sm mb-1.5">{item.title}</h3>
                      <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sponsorship ── */}
      <section className="py-20 lg:py-28 bg-brand-surface border-y border-brand-border" aria-labelledby="sponsorship-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Sponsorship"
              title="Partner with India Battery International Show 2026"
              subtitle="Comprehensive sponsorship packages designed to maximise your brand's reach, visibility, and impact across India's battery and energy storage ecosystem."
              className="mb-14"
              id="sponsorship-heading"
            />
          </FadeUp>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SPONSOR_TIERS.slice(0, 10).map((tier, i) => (
              <FadeUp key={tier.id} delay={i * 40}>
                <div
                  className={`relative h-full p-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 overflow-hidden ${
                    tier.highlight
                      ? "bg-brand-red/5 border-brand-red/30 hover:border-brand-red/60 hover:shadow-[0_8px_32px_rgba(239,46,50,0.15)]"
                      : "bg-brand-elevated border-brand-border hover:border-brand-green/30 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                  }`}
                >
                  {tier.highlight && (
                    <>
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent" aria-hidden="true" />
                      <span className="inline-block text-[9px] text-brand-red font-inter font-bold uppercase tracking-[0.15em] mb-2">Featured</span>
                    </>
                  )}
                  <h3 className="font-syne font-semibold text-white text-sm mb-1.5">{tier.label}</h3>
                  <p className="text-text-secondary text-[11px] leading-relaxed">{tier.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-10 text-center">
            <Link
              href="/sponsor"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0"
            >
              Request Sponsorship Deck
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Why Pune ── */}
      <section className="py-20 lg:py-28 bg-brand-dark border-b border-brand-border" aria-labelledby="pune-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Event Location"
              title="Why Pune"
              subtitle="Pune brings together automotive manufacturing, engineering research, and a strong industrial ecosystem — making it a strategically relevant location for India's battery and energy storage industry."
              className="mb-14"
              id="pune-heading"
            />
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Building2, title: "Automotive & Industrial Hub", desc: "Proximity to major OEMs, automotive suppliers, and industrial clusters in the Pimpri-Chinchwad manufacturing corridor." },
              { icon: Lightbulb, title: "Strong Engineering Ecosystem", desc: "Home to research institutions, engineering companies, and a deep talent pool in manufacturing, R&D, and technology." },
              { icon: Zap, title: "EV & Energy Focus", desc: "Growing adoption of EVs and interest in energy storage across corporate, industrial, and utility segments in the region." },
              { icon: Network, title: "Strategic Business Access", desc: "Exhibitors connect with regional manufacturers, fleet operators, research institutions, and procurement teams." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeUp key={i} delay={i * 80}>
                  <div className="group h-full p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-red/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 mb-4 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red/20 transition-colors">
                      <Icon className="w-5 h-5 text-brand-red" aria-hidden="true" />
                    </div>
                    <h3 className="font-syne font-semibold text-white mb-2 text-sm">{item.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
          <FadeUp className="mt-8 text-center">
            <Link
              href="/why-pune"
              className="inline-flex items-center gap-1.5 text-brand-green font-inter font-semibold text-sm hover:gap-2.5 transition-all duration-200"
            >
              Learn more about Pune as the event location <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="py-20 lg:py-28 bg-brand-surface border-b border-brand-border" aria-labelledby="gallery-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Gallery"
              title="Show Glimpses"
              subtitle="Highlights from India's battery and energy storage exhibition platform. Full gallery coming soon."
              className="mb-12"
              id="gallery-heading"
            />
          </FadeUp>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {GALLERY_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeUp key={i} delay={i * 55}>
                  <div
                    className={`group relative bg-brand-elevated border border-brand-border rounded-xl overflow-hidden hover:border-brand-red/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${
                      item.tall ? "row-span-1 aspect-[4/5]" : "aspect-square"
                    }`}
                    aria-label={`Gallery preview: ${item.label}`}
                  >
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(160deg, rgba(20,28,41,0.6) 0%, rgba(3,4,5,0.9) 100%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Subtle grid */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-[0.08]" aria-hidden="true" />

                    {/* Radial glow on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(239,46,50,0.08) 0%, transparent 70%)" }}
                      aria-hidden="true"
                    />

                    {/* Coming soon badge */}
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-brand-dark/80 border border-brand-border rounded-full backdrop-blur-sm">
                      <span className="text-[9px] font-inter font-semibold text-text-muted uppercase tracking-wider">Coming Soon</span>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5">
                      <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center group-hover:bg-brand-red/20 group-hover:border-brand-red/40 transition-all duration-300">
                        <Icon className="w-6 h-6 text-brand-red/60 group-hover:text-brand-red transition-colors duration-300" aria-hidden="true" />
                      </div>
                      <p className="text-text-muted text-xs font-inter font-semibold text-center leading-tight group-hover:text-text-secondary transition-colors">{item.label}</p>
                    </div>

                    {/* Bottom gradient accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-dark/60 to-transparent" aria-hidden="true" />
                  </div>
                </FadeUp>
              );
            })}
          </div>

          <FadeUp className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-white font-inter text-sm transition-colors"
            >
              View Gallery Page <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Concurrent Shows ── */}
      <section className="py-20 bg-brand-dark border-b border-brand-border" aria-labelledby="concurrent-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Concurrent Shows"
              title="Three Industry Shows. One Venue. Three Days."
              subtitle="India Battery International Show is held alongside two additional dedicated industry shows — creating a comprehensive clean energy and mobility platform."
              className="mb-12"
              id="concurrent-heading"
            />
          </FadeUp>

          <FadeUp>
            <div className="flex flex-wrap justify-center gap-6">
              {LOGOS.concurrent.map((logo) => (
                <div
                  key={logo.alt}
                  className="bg-white rounded-2xl px-7 py-5 flex items-center justify-center shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-shadow"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={180}
                    height={60}
                    className="object-contain h-auto w-[150px] sm:w-[180px]"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Organised By ── */}
      <section className="py-14 bg-brand-surface border-b border-brand-border" aria-label="Organised by">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-text-muted text-[10px] font-inter font-semibold uppercase tracking-[0.22em] mb-6">Organised by</p>
          <div className="inline-flex bg-white rounded-2xl px-7 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
            <Image
              src={LOGOS.organizer.src}
              alt={LOGOS.organizer.alt}
              width={180}
              height={56}
              className="object-contain h-auto w-[140px] sm:w-[180px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CTASection />

      {/* ── Contact ── */}
      <section className="py-20 lg:py-28 bg-brand-surface border-t border-brand-border" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              label="Get in Touch"
              title="Contact the Expo Team"
              subtitle="Our team is ready to answer your questions about exhibiting, sponsoring, visiting, or partnering with India Battery International Show 2026."
              className="mb-12"
              id="contact-heading"
            />
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeUp delay={0}>
              <ContactCard {...CONTACTS[0]} role="Exhibition & Media Enquiries" />
            </FadeUp>
            <FadeUp delay={80}>
              <ContactCard {...CONTACTS[1]} role="Sales & Sponsorship" />
            </FadeUp>

            {/* Venue card */}
            <FadeUp delay={160}>
              <div className="relative group rounded-2xl border border-brand-border bg-brand-elevated p-6 transition-all duration-300 hover:border-brand-green/40 hover:-translate-y-1 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-brand-green/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-brand-green" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-white text-base">Event Venue</h3>
                    <p className="text-brand-green text-[10px] font-inter font-bold uppercase tracking-widest">Location</p>
                  </div>
                </div>

                <address className="not-italic text-text-secondary text-sm leading-relaxed mb-4">
                  {EVENT.venue.name}<br />
                  {EVENT.venue.area}<br />
                  {EVENT.venue.city}, {EVENT.venue.state}<br />
                  {EVENT.venue.country}
                </address>

                <div className="flex items-center gap-2 text-brand-green text-sm font-inter font-semibold">
                  <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {EVENT.dates.display}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
