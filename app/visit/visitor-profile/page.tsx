import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { VISITOR_CATEGORIES } from "@/lib/constants/visitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = generatePageMetadata({
  title: "Visitor Profile | India Battery International Show 2026",
  description:
    "Discover which professionals should visit India Battery International Show 2026 — OEMs, fleet operators, utilities, R&D engineers, investors, government stakeholders, and more.",
  path: "/visit/visitor-profile",
});

export default function VisitorProfilePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Visit", href: "/visit" },
              { label: "Visitor Profile" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Who Should Visit
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              India Battery International Show 2026 is designed for every professional and
              organisation with a stake in battery technology, energy storage, EV power systems, or
              the clean energy transition. If batteries, energy storage, or EV power is part of your
              professional world, this show is for you.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-text-secondary text-base leading-relaxed">
            The visitor community at India Battery International Show spans manufacturers and
            buyers, engineers and investors, government officials and startup founders. What unites
            them is a professional stake in the battery and energy storage ecosystem — whether they
            are sourcing technology, evaluating suppliers, making policy, deploying capital, or
            building the next generation of battery solutions.
          </p>
        </div>
      </section>

      {/* Visitor Category Cards */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Visitor Sectors"
            title="Visitor Categories"
            subtitle="India Battery International Show 2026 welcomes professionals and organisations across 14 visitor categories."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VISITOR_CATEGORIES.map((cat, i) => (
              <div
                key={cat.id}
                className={`group p-6 bg-brand-elevated border border-brand-border rounded-xl transition-all duration-200 ${
                  i % 3 === 0
                    ? "hover:border-brand-red/40"
                    : i % 3 === 1
                    ? "hover:border-brand-cyan/40"
                    : "hover:border-brand-blue/40"
                }`}
              >
                <div
                  className={`w-1 h-8 rounded-full mb-4 ${
                    i % 3 === 0
                      ? "bg-brand-red"
                      : i % 3 === 1
                      ? "bg-brand-cyan"
                      : "bg-brand-blue"
                  }`}
                  aria-hidden="true"
                />
                <h2 className="font-syne font-semibold text-white text-base mb-2">{cat.label}</h2>
                <p className="text-text-secondary text-sm leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-surface border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-syne font-bold text-2xl text-white mb-4">Ready to Attend?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Register your interest to visit India Battery International Show 2026. Our team will
            send you event access information and visitor details.
          </p>
          <Link
            href="/visit/register"
            className="inline-flex items-center justify-center px-8 py-4 border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark font-inter font-semibold rounded-md transition-all duration-200"
          >
            Register as Visitor
          </Link>
        </div>
      </section>
    </>
  );
}
