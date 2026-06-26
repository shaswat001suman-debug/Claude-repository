import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { CONTACTS, EVENT, LOGOS } from "@/lib/constants/event";

const footerLinks = {
  exhibit: [
    { label: "Why Exhibit", href: "/exhibit/why-exhibit" },
    { label: "Exhibitor Profile", href: "/exhibit/exhibitor-profile" },
    { label: "Book a Stall", href: "/exhibit/book-stall" },
    { label: "Download Brochure", href: "/download-brochure" },
  ],
  visit: [
    { label: "Why Visit", href: "/visit" },
    { label: "Visitor Profile", href: "/visit/visitor-profile" },
    { label: "Register as Visitor", href: "/visit/register" },
  ],
  more: [
    { label: "Sponsorship", href: "/sponsor" },
    { label: "Why Pune", href: "/why-pune" },
    { label: "Gallery", href: "/gallery" },
  ],
  info: [
    { label: "About the Show", href: "/about" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-brand-border bg-brand-dark" aria-label="Site footer">
      {/* Gradient divider glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent 0%, rgba(239,46,50,0.4) 30%, rgba(239,46,50,0.6) 50%, rgba(239,46,50,0.4) 70%, transparent 100%)" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" aria-label={`${EVENT.name} home`} className="mb-5 inline-block bg-white rounded-xl px-4 py-2.5">
              <Image
                src={LOGOS.mainExpo.src}
                alt={LOGOS.mainExpo.alt}
                width={160}
                height={52}
                className="h-auto w-[140px] object-contain"
                style={{ height: "auto" }}
              />
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-7 text-text-secondary">
              A dedicated B2B exhibition platform for India&apos;s battery, EV power,
              energy storage, recycling, BMS, charging, and clean-tech ecosystem.
            </p>

            <div className="space-y-2 text-sm text-text-muted">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <span>{EVENT.venue.full}</span>
              </div>
              <div className="flex items-center gap-2 font-inter font-bold text-brand-green">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green inline-block" aria-hidden="true" />
                {EVENT.dates.display}
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-[10px] font-inter font-bold uppercase tracking-[0.22em] text-text-muted">Organised by</p>
              <div className="inline-block bg-white rounded-xl px-4 py-2">
                <Image
                  src={LOGOS.organizer.src}
                  alt={LOGOS.organizer.alt}
                  width={120}
                  height={38}
                  className="h-auto w-[100px] object-contain"
                />
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-[10px] font-inter font-bold uppercase tracking-[0.22em] text-text-muted">Concurrent Shows</p>
              <div className="flex flex-wrap gap-3">
                {LOGOS.concurrent.map((logo) => (
                  <div key={logo.alt} className="inline-block bg-white rounded-xl px-3 py-2">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={100}
                      height={32}
                      className="h-auto w-[84px] object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <FooterColumn title="Exhibit" links={footerLinks.exhibit} />

          <div>
            <FooterColumn title="Visit" links={footerLinks.visit} />
            <div className="mt-7">
              <FooterColumn title="More" links={footerLinks.more} />
            </div>
          </div>

          <div>
            <FooterColumn title="Information" links={footerLinks.info} />
            <h3 className="mt-7 mb-3 font-syne text-sm font-bold text-white">Contact</h3>
            <div className="space-y-4">
              {CONTACTS.map((contact) => (
                <div key={contact.email} className="text-sm text-text-muted">
                  <p className="mb-1.5 text-xs font-inter font-bold text-text-secondary">{contact.name}</p>
                  <a
                    href={contact.phoneHref}
                    className="mb-0.5 flex items-center gap-1.5 transition-colors hover:text-brand-red"
                    aria-label={`Call ${contact.name}`}
                  >
                    <Phone className="h-3 w-3 shrink-0 text-brand-red" aria-hidden="true" />
                    {contact.phone}
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-1.5 transition-colors hover:text-brand-green"
                    aria-label={`Email ${contact.name}`}
                  >
                    <Mail className="h-3 w-3 shrink-0 text-brand-green" aria-hidden="true" />
                    {contact.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} {EVENT.organizer.name}. All rights reserved.</p>
          <a
            href={EVENT.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:text-brand-red"
          >
            {EVENT.website}
            <ExternalLink className="h-3 w-3 ml-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h3 className="mb-4 font-syne text-sm font-bold text-white">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-text-muted transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
