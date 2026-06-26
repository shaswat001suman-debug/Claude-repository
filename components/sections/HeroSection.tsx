"use client";

import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, Zap, ArrowRight } from "lucide-react";
import { EVENT, LOGOS } from "@/lib/constants/event";

const TICKER_ITEMS = [
  "Advanced Battery Technology",
  "EV Power Systems",
  "Energy Storage Solutions",
  "Battery Management Systems",
  "Recycling & Second-Life",
  "Charging Technology",
  "Battery Manufacturing",
  "Clean-Tech Innovation",
  "Grid-Scale Storage",
  "B2B Matchmaking",
];

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col pt-16 overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-brand-dark" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-pattern opacity-100" aria-hidden="true" />

      {/* Red glow — top right */}
      <div
        className="absolute -top-32 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(239,46,50,0.18) 0%, transparent 60%)" }}
        aria-hidden="true"
      />
      {/* Green glow — bottom left */}
      <div
        className="absolute bottom-0 -left-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,168,89,0.12) 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      {/* Blue glow — center subtle */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(239,46,50,0.04) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* ── Main content area ── */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center w-full">

          {/* ── LEFT COLUMN ── */}
          <div>
            {/* Logo */}
            <div className="mb-7" style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s both" }}>
              <div className="inline-flex bg-white rounded-xl px-4 py-3 shadow-[0_4px_32px_rgba(239,46,50,0.18)]">
                <Image
                  src={LOGOS.mainExpo.src}
                  alt={LOGOS.mainExpo.alt}
                  width={260}
                  height={72}
                  className="object-contain h-auto w-[190px] sm:w-[230px] lg:w-[260px]"
                  priority
                  fetchPriority="high"
                />
              </div>
            </div>

            {/* Platform badge */}
            <div
              className="flex flex-wrap items-center gap-2.5 mb-6"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both" }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-inter font-bold rounded-full uppercase tracking-[0.15em]">
                <Zap className="w-3 h-3" aria-hidden="true" />
                Dedicated B2B Battery Platform
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-syne font-bold text-[2.4rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem] text-white leading-[1.08] mb-5 tracking-tight"
              style={{ animation: "heroReveal 0.8s cubic-bezier(0.22,1,0.36,1) 0.3s both" }}
            >
              Powering India&apos;s<br />
              <span className="text-brand-red">Battery, Energy Storage</span><br />
              <span className="text-brand-green">&amp; EV Technology</span>{" "}
              <span className="text-white">Future</span>
            </h1>

            {/* Event name */}
            <p
              className="text-white/90 font-syne font-semibold text-lg sm:text-xl mb-2"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.38s both" }}
            >
              {EVENT.name}
            </p>

            {/* Sector description */}
            <p
              className="text-text-muted text-sm font-inter mb-8 max-w-xl leading-relaxed"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.44s both" }}
            >
              India&apos;s dedicated B2B platform for advanced batteries, EV power systems, energy storage, recycling, BMS, charging technology, manufacturing, and clean-tech innovation.
            </p>

            {/* Date + Venue pills */}
            <div
              className="flex flex-col sm:flex-row gap-2.5 mb-8"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.5s both" }}
            >
              <div className="flex items-center gap-2.5 px-4 py-2.5 bg-brand-surface/90 border border-brand-border rounded-xl backdrop-blur-sm">
                <CalendarDays className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                <span className="text-white font-inter font-bold text-sm">{EVENT.dates.display}</span>
              </div>
              <div className="flex items-start gap-2.5 px-4 py-2.5 bg-brand-surface/90 border border-brand-border rounded-xl backdrop-blur-sm">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-text-secondary font-inter text-sm leading-snug">{EVENT.venue.full}</span>
              </div>
            </div>

            {/* CTA grid */}
            <div
              className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.58s both" }}
            >
              <Link
                href="/exhibit/book-stall"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0 text-sm"
              >
                Book Your Stall
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/visit/register"
                className="inline-flex items-center justify-center px-6 py-3.5 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-dark font-inter font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm"
              >
                Register as Visitor
              </Link>
              <Link
                href="/download-brochure"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-brand-border text-text-secondary hover:text-white hover:border-white/40 font-inter font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm"
              >
                Download Brochure
              </Link>
              <Link
                href="/sponsor"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-brand-border text-text-secondary hover:text-white hover:border-white/40 font-inter font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm"
              >
                Become a Sponsor
              </Link>
            </div>

            {/* Concurrent shows strip */}
            <div
              className="border-t border-brand-border pt-5"
              style={{ animation: "heroReveal 0.7s cubic-bezier(0.22,1,0.36,1) 0.66s both" }}
            >
              <p className="text-text-muted text-[10px] font-inter font-semibold uppercase tracking-[0.22em] mb-3">
                Running Alongside
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {LOGOS.concurrent.map((logo) => (
                  <div
                    key={logo.alt}
                    className="bg-white rounded-lg px-3 py-2 flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-shadow"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={120}
                      height={40}
                      className="object-contain h-auto w-[100px] sm:w-[120px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN — Premium Battery Visual (lg+) ── */}
          <div
            className="hidden lg:flex flex-col items-center justify-center"
            style={{ animation: "heroReveal 0.9s cubic-bezier(0.22,1,0.36,1) 0.4s both" }}
          >
            <div
              className="relative w-full max-w-[360px]"
              style={{ animation: "float-card 7s ease-in-out infinite" }}
            >
              {/* Outer glow ring */}
              <div
                className="absolute -inset-8 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(239,46,50,0.22) 0%, rgba(0,168,89,0.08) 50%, transparent 70%)" }}
                aria-hidden="true"
              />

              {/* Main card */}
              <div className="relative bg-brand-elevated border border-white/10 rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]">
                {/* Subtle inner grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.12]" aria-hidden="true" />

                {/* Circuit lines SVG */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 320 400"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path d="M0 80 H60 V120 H180 V60 H260 V140" stroke="rgba(239,46,50,0.15)" strokeWidth="1" strokeDasharray="6 4" />
                  <path d="M320 200 H240 V280 H80 V320 H0" stroke="rgba(0,168,89,0.12)" strokeWidth="1" strokeDasharray="6 4" />
                  <path d="M60 0 V40 H120 V80" stroke="rgba(239,46,50,0.1)" strokeWidth="1" />
                  <path d="M260 400 V360 H200 V300" stroke="rgba(0,168,89,0.1)" strokeWidth="1" />
                  <circle cx="60" cy="40" r="3" fill="rgba(239,46,50,0.3)" />
                  <circle cx="120" cy="80" r="3" fill="rgba(239,46,50,0.3)" />
                  <circle cx="240" cy="280" r="3" fill="rgba(0,168,89,0.3)" />
                  <circle cx="200" cy="300" r="3" fill="rgba(0,168,89,0.3)" />
                </svg>

                {/* Content */}
                <div className="relative p-8">
                  {/* Battery SVG visualization */}
                  <div className="flex flex-col items-center mb-7">
                    <div className="relative">
                      {/* Outer glow behind battery */}
                      <div
                        className="absolute inset-0 blur-2xl rounded-full pointer-events-none"
                        style={{
                          background: "radial-gradient(ellipse at 50% 70%, rgba(239,46,50,0.4) 0%, transparent 60%)",
                          animation: "glow-pulse-red 3s ease-in-out infinite",
                        }}
                        aria-hidden="true"
                      />

                      <svg
                        viewBox="0 0 160 270"
                        className="relative w-32 h-52"
                        aria-label="Battery charge visualization — India Battery International Show 2026"
                      >
                        {/* Battery outer shell */}
                        <rect x="8" y="22" width="144" height="240" rx="14" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />

                        {/* Terminal nub */}
                        <rect x="54" y="8" width="52" height="16" rx="5" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                        {/* Clip path for fill */}
                        <defs>
                          <clipPath id="battClip">
                            <rect x="10" y="24" width="140" height="236" rx="12" />
                          </clipPath>
                          <linearGradient id="chargeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#EF2E32" stopOpacity="1" />
                            <stop offset="50%" stopColor="#c8181c" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#8b0000" stopOpacity="0.9" />
                          </linearGradient>
                          <linearGradient id="glintGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                            <stop offset="40%" stopColor="rgba(255,255,255,0.15)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                          </linearGradient>
                        </defs>

                        <g clipPath="url(#battClip)">
                          {/* Background of battery interior */}
                          <rect x="10" y="24" width="140" height="236" fill="rgba(5,8,15,0.8)" />

                          {/* Animated charge fill */}
                          <rect
                            x="10"
                            y="44"
                            width="140"
                            height="216"
                            fill="url(#chargeGrad)"
                            style={{
                              transformOrigin: "50% 100%",
                              transformBox: "fill-box",
                              animation: "batteryCharge 2.6s cubic-bezier(0.22,1,0.36,1) 0.8s both",
                            }}
                          />

                          {/* Segment dividers */}
                          <line x1="10" y1="116" x2="150" y2="116" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                          <line x1="10" y1="170" x2="150" y2="170" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                          <line x1="10" y1="224" x2="150" y2="224" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />

                          {/* Glint overlay */}
                          <rect x="10" y="44" width="140" height="216" fill="url(#glintGrad)" />

                          {/* Rising particles */}
                          {[
                            { cx: 45, delay: "0.8s", dur: "2.4s" },
                            { cx: 80, delay: "1.2s", dur: "2.8s" },
                            { cx: 115, delay: "1.6s", dur: "2.2s" },
                            { cx: 60, delay: "2s", dur: "3s" },
                            { cx: 100, delay: "2.4s", dur: "2.6s" },
                          ].map((p, i) => (
                            <circle
                              key={i}
                              cx={p.cx}
                              cy="240"
                              r="3"
                              fill="rgba(255,180,0,0.7)"
                              style={{
                                animation: `particle-rise ${p.dur} ease-out ${p.delay} infinite`,
                              }}
                            />
                          ))}
                        </g>

                        {/* Bolt icon */}
                        <path
                          d="M88 95 L72 135 H84 L76 175 L106 127 H93 L102 95 Z"
                          fill="rgba(255,255,255,0.95)"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="0.5"
                          style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))" }}
                        />

                        {/* Corner dots */}
                        <rect x="10" y="24" width="4" height="4" rx="1" fill="rgba(239,46,50,0.5)" />
                        <rect x="146" y="24" width="4" height="4" rx="1" fill="rgba(239,46,50,0.5)" />
                        <rect x="10" y="256" width="4" height="4" rx="1" fill="rgba(0,168,89,0.5)" />
                        <rect x="146" y="256" width="4" height="4" rx="1" fill="rgba(0,168,89,0.5)" />
                      </svg>
                    </div>

                    {/* Status label */}
                    <div className="mt-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-red" style={{ animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite" }} aria-hidden="true" />
                      <span className="text-brand-red text-[11px] font-inter font-bold uppercase tracking-[0.2em]">
                        Charging India&apos;s Future
                      </span>
                    </div>
                  </div>

                  {/* 3 mini stats cards */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { top: "3 Days", bottom: "Oct 2–4, 2026" },
                      { top: "B2B Focus", bottom: "Industry Platform" },
                      { top: "15+ Sectors", bottom: "Tech Categories" },
                    ].map((card) => (
                      <div
                        key={card.top}
                        className="bg-brand-dark/60 border border-white/[0.07] rounded-xl p-2.5 text-center backdrop-blur-sm"
                      >
                        <p className="text-white font-syne font-bold text-[11px] leading-tight">{card.top}</p>
                        <p className="text-text-muted text-[9px] font-inter mt-0.5 leading-tight">{card.bottom}</p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom red accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-60" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Ticker strip at bottom ── */}
      <div
        className="relative z-10 border-t border-brand-border bg-brand-surface/60 backdrop-blur-sm overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="flex gap-0 py-3 whitespace-nowrap"
          style={{ animation: "ticker 25s linear infinite" }}
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 text-text-muted text-xs font-inter font-medium uppercase tracking-widest px-6"
            >
              <span className="w-1 h-1 rounded-full bg-brand-red shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
