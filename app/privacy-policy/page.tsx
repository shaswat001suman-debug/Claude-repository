// Legal review recommended before publication

import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT, CONTACTS } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = generatePageMetadata({
  title: "Privacy Policy | India Battery International Show 2026",
  description:
    "Privacy policy for India Battery International Show 2026 — how we collect, use, and protect personal data submitted through registration, inquiry, and brochure download forms.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Privacy Policy
            </h1>
            <p className="mt-6 text-text-secondary text-base">
              Effective Date: June 2025 — Last updated: June 2025
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert prose-sm max-w-none space-y-12">

            <div className="p-5 bg-brand-elevated border border-brand-border rounded-xl text-text-secondary text-sm leading-relaxed">
              This privacy policy describes how {EVENT.organizer.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;) collects, uses, and protects personal information submitted through the
              India Battery International Show 2026 website and associated registration and inquiry
              forms.
            </div>

            {[
              {
                title: "1. Information We Collect",
                content: [
                  "We collect personal information that you voluntarily provide to us when you submit an inquiry, register as a visitor, request an exhibitor kit, enquire about sponsorship, or download the show brochure.",
                  "The information we collect may include: your name, job title, company name, company type and sector, email address, phone number, city/country, and any message or inquiry content you provide in form fields.",
                  "We may also collect technical data such as browser type, device type, and pages visited on our website through cookies and analytics tools. This is used for website performance and improvement purposes only.",
                ],
              },
              {
                title: "2. How We Use Your Information",
                content: [
                  "We use the information you provide to respond to your inquiry or registration, to send you event-related information including registration confirmation, event updates, and logistical details, and to provide you with requested documents such as the show brochure or exhibitor kit.",
                  "We may also use your contact details to inform you about future editions of India Battery International Show or related events organised by Futurex Trade Fair & Events Pvt. Ltd. You may opt out of these communications at any time.",
                  "We do not use your personal data for automated decision-making or profiling purposes.",
                ],
              },
              {
                title: "3. Data Sharing",
                content: [
                  "We do not sell your personal data to third parties.",
                  "We may share your information with co-organisers or authorised service providers who assist in the operation of the event — such as registration platform providers or email communication tools — under strict confidentiality obligations.",
                  "If you register as a visitor or exhibitor, your professional contact details (name, company, designation) may be included in the official show directory distributed to registered participants.",
                  "We may disclose information if required by applicable law, regulation, or legal process.",
                ],
              },
              {
                title: "4. Data Security",
                content: [
                  "We implement reasonable technical and organisational measures to protect personal data from unauthorised access, loss, or misuse. However, no internet transmission is entirely secure, and we cannot guarantee absolute data security.",
                  "We retain personal data for as long as necessary to fulfil the purposes described in this policy, or as required by applicable law.",
                ],
              },
              {
                title: "5. Your Rights",
                content: [
                  "You have the right to request access to the personal data we hold about you, to request correction of inaccurate information, or to request deletion of your data where we have no legal obligation to retain it.",
                  "You may withdraw consent to receive marketing communications at any time by contacting us using the details below.",
                  "To exercise any of these rights, please contact us at the email address listed in the Contact Us section below.",
                ],
              },
              {
                title: "6. Cookies",
                content: [
                  "Our website may use cookies and similar tracking technologies to improve user experience and analyse website traffic. By using our website, you consent to the use of cookies in accordance with this policy.",
                  "You can control cookie settings through your browser. Disabling cookies may affect certain features of the website.",
                ],
              },
              {
                title: "7. Third-Party Links",
                content: [
                  "Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies independently.",
                ],
              },
              {
                title: "8. Changes to This Policy",
                content: [
                  "We may update this privacy policy from time to time. The updated policy will be posted on this page with a revised effective date. We encourage you to review this policy periodically.",
                ],
              },
              {
                title: "9. Contact Us",
                content: [
                  `For privacy-related queries, to exercise your data rights, or for any questions about how we handle your personal information, please contact us:`,
                ],
                contacts: true,
              },
            ].map((section) => (
              <div key={section.title} className="space-y-4">
                <h2 className="font-syne font-bold text-xl text-white">{section.title}</h2>
                {section.content.map((para, i) => (
                  <p key={i} className="text-text-secondary text-sm leading-relaxed">{para}</p>
                ))}
                {section.contacts && (
                  <div className="space-y-2 mt-2">
                    {CONTACTS.map((c) => (
                      <div key={c.email} className="text-text-secondary text-sm">
                        <span className="text-white font-medium">{c.name}</span> —{" "}
                        <a href={`mailto:${c.email}`} className="text-brand-cyan hover:underline">
                          {c.email}
                        </a>{" "}
                        / <a href={c.phoneHref} className="text-brand-cyan hover:underline">{c.phone}</a>
                      </div>
                    ))}
                    <div className="text-text-secondary text-sm mt-2">
                      <span className="text-white font-medium">{EVENT.organizer.name}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}
