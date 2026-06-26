import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT, CONTACTS } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/ui/ContactCard";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPin, CalendarDays } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact | India Battery International Show 2026",
  description:
    "Contact the India Battery International Show 2026 team for exhibitor inquiries, sponsorship, visitor registration, and general questions. Reach us by phone, email, or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Contact India Battery International Show Team
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Our team is available to answer your questions about exhibiting, sponsoring, visiting,
              or partnering with India Battery International Show 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Team"
            title="Get in Touch"
            subtitle="Reach our expo team directly by phone, email, or WhatsApp."
            className="mb-10"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONTACTS.map((c) => (
              <ContactCard key={c.email} {...c} />
            ))}

            {/* Venue Card */}
            <div className="p-6 bg-brand-elevated border border-brand-border rounded-xl">
              <h3 className="font-syne font-semibold text-white text-lg mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-red" aria-hidden="true" />
                Event Venue
              </h3>
              <address className="not-italic text-text-secondary text-sm leading-relaxed">
                {EVENT.venue.name}<br />
                {EVENT.venue.area}<br />
                {EVENT.venue.city}, {EVENT.venue.state}<br />
                {EVENT.venue.country}
              </address>
              <div className="mt-4 flex items-center gap-2 text-brand-cyan font-inter font-medium text-sm">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                {EVENT.dates.display}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location visual */}
      <section className="py-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Location"
            title={EVENT.venue.name}
            subtitle={EVENT.venue.full}
            className="mb-8"
          />
          <div className="w-full h-64 lg:h-96 bg-brand-elevated border border-brand-border rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-brand-red mx-auto mb-3" aria-hidden="true" />
              <p className="text-text-secondary text-sm font-inter">
                Interactive map will be embedded here
              </p>
              <p className="text-text-muted text-xs mt-2">{EVENT.venue.full}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-brand-surface border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                label="Send a Message"
                title="Write to Us"
                align="left"
                subtitle="Use the form to send a message to our team. We aim to respond to all inquiries within one business day."
              />
              <div className="mt-8 space-y-4">
                {[
                  { topic: "Exhibitor Inquiries", contact: "Nidhi Sharma — nidhi@futurextrade.com" },
                  { topic: "Sponsorship", contact: "Nashra Ahmad — sales@futurextrade.com" },
                  { topic: "Visitor Registration", contact: "nidhi@futurextrade.com" },
                  { topic: "General Questions", contact: "sales@futurextrade.com" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-white font-inter font-medium text-sm">{item.topic}:</span>
                      <span className="text-text-secondary text-sm ml-1">{item.contact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-elevated border border-brand-border rounded-xl p-6 lg:p-8">
              <h2 className="font-syne font-bold text-xl text-white mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
