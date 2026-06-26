import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { FAQS } from "@/lib/constants/faqs";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQSchema } from "@/components/seo/FAQSchema";

export const metadata: Metadata = generatePageMetadata({
  title: "FAQs | India Battery International Show 2026",
  description:
    "Frequently asked questions about India Battery International Show 2026 — exhibiting, visiting, sponsorship, B2B matchmaking, venue, travel, and media partnerships.",
  path: "/faqs",
});

// Flatten all FAQ items for the schema
const ALL_FAQS = FAQS.flatMap((cat) => cat.questions.map((q) => ({ q: q.q, a: q.a })));

export default function FAQsPage() {
  return (
    <>
      <FAQSchema faqs={ALL_FAQS} />

      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              Answers to common questions about India Battery International Show 2026 — exhibiting,
              visiting, sponsorship, B2B matchmaking, venue, travel, and more.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {FAQS.map((category) => (
            <div key={category.category}>
              <SectionHeading
                label="FAQ"
                title={category.category}
                align="left"
                className="mb-8"
              />
              <div className="space-y-6">
                {category.questions.map((item, i) => (
                  <div
                    key={i}
                    className="p-6 bg-brand-elevated border border-brand-border rounded-xl hover:border-brand-red/30 transition-colors"
                  >
                    <h3 className="font-syne font-semibold text-white text-base mb-3">
                      {item.q}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-brand-surface border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-syne font-bold text-2xl text-white mb-4">Still Have Questions?</h2>
          <p className="text-text-secondary mb-2">
            Contact our team directly — we are happy to help.
          </p>
          <p className="text-text-secondary text-sm">
            Email:{" "}
            <a href="mailto:nidhi@futurextrade.com" className="text-brand-cyan hover:underline">
              nidhi@futurextrade.com
            </a>{" "}
            or{" "}
            <a href="mailto:sales@futurextrade.com" className="text-brand-cyan hover:underline">
              sales@futurextrade.com
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
