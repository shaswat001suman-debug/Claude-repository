import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisitorRegistrationForm } from "@/components/forms/VisitorRegistrationForm";
import { MapPin, CalendarDays } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Register as Visitor | India Battery International Show 2026",
  description:
    "Register to visit India Battery International Show 2026 in Pune — 02–03–04 October 2026. Access India's dedicated battery, energy storage, and EV power exhibition and B2B platform.",
  path: "/visit/register",
});

const REGISTRATION_BENEFITS = [
  "Access to the full exhibition floor spanning all battery and energy storage sectors",
  "Access to live technology showcases and product demonstrations across 15+ sectors",
  "Participation in B2B matchmaking — scheduled meetings with exhibitors and buyers",
  "Invitation to networking events and industry roundtables",
  "Access to the show directory — all exhibitor profiles and product listings",
  "Co-located access to India EV International Show",
];

export default function VisitorRegisterPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Visit", href: "/visit" },
              { label: "Register" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Register as Visitor
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Register your interest to visit India Battery International Show 2026. Our team will
              confirm your registration and send you event access details.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Form + Benefits */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Benefits */}
            <div>
              <SectionHeading
                label="What You Get"
                title="Your Visitor Registration Includes"
                align="left"
                className="mb-8"
              />
              <ul className="space-y-3">
                {REGISTRATION_BENEFITS.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" aria-hidden="true" />
                    <span className="text-text-secondary text-sm leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Event Details */}
              <div className="mt-10 p-6 bg-brand-elevated border border-brand-border rounded-xl">
                <h3 className="font-syne font-semibold text-white mb-4">Event Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CalendarDays className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wide mb-0.5">Dates</p>
                      <p className="text-white font-inter font-medium text-sm">{EVENT.dates.display}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wide mb-0.5">Venue</p>
                      <address className="not-italic text-white font-inter font-medium text-sm leading-snug">
                        {EVENT.venue.name}<br />
                        {EVENT.venue.area}<br />
                        {EVENT.venue.city}, {EVENT.venue.state}
                      </address>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-brand-border">
                    <p className="text-text-muted text-xs uppercase tracking-wide mb-1">Concurrent Shows</p>
                    <p className="text-brand-green font-inter font-medium text-sm">India EV International Show · India Solar International Show</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-brand-elevated border border-brand-border rounded-xl p-6 lg:p-8">
              <h2 className="font-syne font-bold text-xl text-white mb-6">Visitor Registration</h2>
              <VisitorRegistrationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
