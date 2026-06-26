import Link from "next/link";
import { Download, Sparkles, ArrowRight, Handshake } from "lucide-react";

export function CTASection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-brand-dark py-24 lg:py-32 text-white"
      aria-label="Call to action"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(239,46,50,0.18) 0%, transparent 60%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/3 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(0,168,89,0.08) 0%, transparent 60%)" }}
        aria-hidden="true"
      />

      {/* Large faded "2026" watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-syne font-extrabold text-white/[0.025] leading-none"
          style={{ fontSize: "clamp(120px, 25vw, 280px)" }}
        >
          2026
        </span>
      </div>

      {/* Animated energy line */}
      <div className="absolute top-0 left-0 right-0 h-px" aria-hidden="true">
        <div
          className="h-full"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(239,46,50,0.6) 30%, rgba(239,46,50,0.8) 50%, rgba(239,46,50,0.6) 70%, transparent 100%)",
            animation: "shimmer 3s ease-in-out infinite",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-red/25 bg-brand-red/10 px-4 py-1.5 text-xs font-inter font-bold uppercase tracking-[0.2em] text-brand-red">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Ready to Participate?
        </div>

        <h2 className="font-syne text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl mb-6">
          Join India Battery{" "}
          <span className="text-gradient-red">International Show 2026</span>
        </h2>

        <p className="mx-auto max-w-2xl text-base lg:text-lg leading-relaxed text-text-secondary">
          A focused B2B exhibition platform for batteries, EV power systems, energy storage,
          recycling, BMS, charging technologies, and clean-tech innovation.
          <br className="hidden sm:block" />
          <strong className="text-white font-semibold"> 02–03–04 October 2026 · Pune, India.</strong>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
          <Link
            href="/exhibit/book-stall"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-red hover:bg-red-600 text-white font-inter font-bold rounded-xl transition-all duration-200 hover:shadow-red-glow hover:-translate-y-0.5 active:translate-y-0"
          >
            Book Your Stall
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/visit/register"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-dark font-inter font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Register as Visitor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/sponsor"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-elevated border border-brand-border text-white hover:border-white/30 font-inter font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Handshake className="h-4 w-4 text-brand-red" aria-hidden="true" />
            Sponsorship Enquiry
          </Link>
          <Link
            href="/download-brochure"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-elevated border border-brand-border text-white hover:border-white/30 font-inter font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Download className="h-4 w-4 text-text-muted" aria-hidden="true" />
            Download Brochure
          </Link>
        </div>

        {/* Bottom date strip */}
        <div className="mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-text-muted text-xs font-inter">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" aria-hidden="true" />
            02–03–04 October 2026
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green inline-block" aria-hidden="true" />
            Pune, India
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" aria-hidden="true" />
            3 Days · 2 Concurrent Shows
          </span>
        </div>
      </div>
    </section>
  );
}
