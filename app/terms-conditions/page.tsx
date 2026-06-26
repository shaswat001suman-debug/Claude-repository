// Legal review recommended before publication

import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { EVENT, CONTACTS } from "@/lib/constants/event";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = generatePageMetadata({
  title: "Terms & Conditions | India Battery International Show 2026",
  description:
    "Terms and conditions for participation in India Battery International Show 2026 — exhibitors, visitors, sponsors, and registrants.",
  path: "/terms-conditions",
});

export default function TermsConditionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Terms &amp; Conditions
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
          <div className="space-y-12">

            <div className="p-5 bg-brand-elevated border border-brand-border rounded-xl text-text-secondary text-sm leading-relaxed">
              These Terms and Conditions govern participation in {EVENT.name} (&ldquo;the Event&rdquo;),
              organised by {EVENT.organizer.name} (&ldquo;the Organiser&rdquo;). By registering as an
              exhibitor, visitor, sponsor, or partner, or by submitting any inquiry or registration
              form, you agree to be bound by these terms.
            </div>

            {[
              {
                title: "1. Acceptance of Terms",
                paragraphs: [
                  `By participating in ${EVENT.name} in any capacity — as exhibitor, visitor, sponsor, media representative, or partner — you confirm that you have read, understood, and agree to these terms and conditions.`,
                  "The Organiser reserves the right to amend these terms at any time. Updated terms will be posted on this website. Continued participation constitutes acceptance of the updated terms.",
                ],
              },
              {
                title: "2. Registration",
                paragraphs: [
                  "All registrations — for exhibitors, visitors, and other participants — are subject to acceptance by the Organiser. Submission of a registration or inquiry form does not guarantee acceptance or space allocation.",
                  "Registrants are responsible for providing accurate and complete information. The Organiser reserves the right to reject or cancel any registration where information provided is found to be inaccurate or misleading.",
                  "Registrations are non-transferable unless expressly authorised by the Organiser in writing.",
                ],
              },
              {
                title: "3. Exhibitor Terms",
                paragraphs: [
                  `Exhibitors at ${EVENT.name} must comply with all event rules, floor plan allocations, build-up and teardown schedules, and venue regulations as communicated by the Organiser.`,
                  "Exhibition space is allocated at the sole discretion of the Organiser. Allocated space may not be sublet, shared, or transferred to any third party without prior written consent.",
                  "Exhibitors are responsible for the conduct of their staff and agents on-site. Any conduct deemed disruptive or inappropriate by the Organiser may result in removal from the event without refund.",
                  "Cancellation and refund terms for paid exhibition space will be specified in the individual exhibitor booking agreement. The Organiser's standard policy applies where no specific agreement exists.",
                  "Exhibitors must comply with all applicable laws and regulations, including those relating to product safety, labelling, and advertising. The Organiser accepts no liability for exhibitor products or services.",
                ],
              },
              {
                title: "4. Visitor Terms",
                paragraphs: [
                  "Visitor access to the event is subject to registration and any applicable entry requirements communicated by the Organiser prior to the event.",
                  "Visitors must comply with the event's code of conduct, venue rules, and all instructions from event staff and security personnel.",
                  "Visitors may not engage in solicitation, distribution of marketing materials, or any commercial activity on the exhibition floor without the Organiser's prior written approval.",
                  "The Organiser reserves the right to refuse entry or remove any visitor who fails to comply with event rules or whose conduct is deemed inappropriate.",
                ],
              },
              {
                title: "5. Intellectual Property",
                paragraphs: [
                  `The name "${EVENT.name}", associated logos, branding, and all event-related materials are the intellectual property of ${EVENT.organizer.name} and may not be reproduced, used in advertising, or distributed without prior written permission.`,
                  "Exhibitors and sponsors retain ownership of their own intellectual property displayed at the event. By participating, they grant the Organiser a limited, non-exclusive licence to use their company name and logo in official event materials, publications, and marketing communications related to the event.",
                  "Photography and videography at the event may be used by the Organiser for promotional and editorial purposes. Participants who do not wish to be included in official event photography should notify the Organiser in advance.",
                ],
              },
              {
                title: "6. Liability",
                paragraphs: [
                  `${EVENT.organizer.name} shall not be liable for any loss, damage, injury, or claim arising from participation in the event, except where such liability cannot be excluded by applicable law.`,
                  "Exhibitors are responsible for the security of their exhibits, equipment, and materials. The Organiser does not accept liability for theft, damage, or loss of exhibitor property.",
                  `In the event that ${EVENT.name} is cancelled, postponed, or materially changed due to circumstances beyond the Organiser's reasonable control — including but not limited to force majeure events, government restrictions, or venue unavailability — the Organiser's liability shall be limited to a refund of sums paid, at the Organiser's discretion.`,
                  "Nothing in these terms limits liability for death or personal injury caused by negligence, or for fraudulent misrepresentation.",
                ],
              },
              {
                title: "7. Amendments",
                paragraphs: [
                  "The Organiser reserves the right to make changes to the event programme, exhibitor layout, show schedule, and other event elements at any time. The Organiser will endeavour to provide reasonable notice of material changes.",
                  "These Terms and Conditions may be updated from time to time. The version published on this website at the time of registration shall apply.",
                ],
              },
              {
                title: "8. Governing Law",
                paragraphs: [
                  "These Terms and Conditions shall be governed by the laws of India. Any disputes arising from participation in the event shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.",
                ],
              },
              {
                title: "9. Contact",
                paragraphs: [
                  "For questions about these Terms and Conditions, please contact us:",
                ],
                contacts: true,
              },
            ].map((section) => (
              <div key={section.title} className="space-y-4">
                <h2 className="font-syne font-bold text-xl text-white">{section.title}</h2>
                {section.paragraphs.map((para, i) => (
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
