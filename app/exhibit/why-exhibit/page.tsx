import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = generatePageMetadata({
  title: "Why Exhibit at India Battery International Show 2026 | Exhibitor Benefits",
  description:
    "Discover the business benefits of exhibiting at India Battery International Show 2026 — qualified lead generation, product launches, brand visibility, investor access, and distributor channel opportunities.",
  path: "/exhibit/why-exhibit",
});

const BENEFITS = [
  {
    number: "01",
    title: "Meet Serious Buyers",
    body: [
      "India Battery International Show 2026 is built exclusively for the battery, EV power, and energy storage ecosystem. Every visitor who walks through the door is here for a purpose — to source suppliers, evaluate technologies, find system integrators, or make procurement decisions. This is not a general-purpose trade fair.",
      "Procurement managers from automotive OEMs, fleet operators evaluating charging and battery infrastructure, utility company engineers assessing BESS solutions, and industrial buyers reviewing backup power and UPS upgrades — these are the people your exhibition team will meet on the show floor.",
      "The co-location with India EV International Show further expands buyer access. EV manufacturers, 2W and 3W OEMs, and commercial vehicle companies attending the EV show represent a direct buyer community for battery cells, packs, BMS, thermal management, and charging systems.",
    ],
    accent: "red",
  },
  {
    number: "02",
    title: "Launch Your Products",
    body: [
      "A trade show is one of the most efficient channels for a new product launch in B2B markets. You get a physical, live demonstration space, a concentrated audience of relevant buyers and decision-makers, and real-time market feedback — all in one place.",
      "India Battery International Show 2026 offers a compelling launch platform for new battery chemistries, advanced BMS products, energy storage systems, recycling technologies, or manufacturing equipment. Whether it's a new cell format, an upgraded thermal management solution, or a next-generation EV charger, the show gives your launch immediate industry visibility.",
      "Exhibitors can combine floor demonstrations with product showcase presentations to build credibility and awareness — turning a product launch into a full thought-leadership moment within the industry.",
    ],
    accent: "cyan",
  },
  {
    number: "03",
    title: "Generate Qualified Leads",
    body: [
      "Three days at India Battery International Show 2026 can yield months of qualified sales pipeline. Unlike digital lead generation channels where audience quality varies, the show floor self-selects for serious intent — visitors are present because they have a professional reason to be there.",
      "Your exhibition team will have conversations with procurement heads who have active budgets, engineers evaluating technologies for current projects, and business development managers looking for partnership opportunities. These are not cold contacts — they are warm, in-person conversations with stakeholders who came to you.",
      "The show's B2B matchmaking programme adds structured meeting capacity on top of organic walk-in traffic, ensuring that your most important target accounts have pre-scheduled time at your booth.",
    ],
    accent: "blue",
  },
  {
    number: "04",
    title: "Build Brand Visibility",
    body: [
      "India Battery International Show 2026 creates multiple brand touchpoints before, during, and after the event. As an exhibitor, your brand appears in the official show directory, on the event website, in marketing communications, and — depending on your package — in sponsor and partner materials.",
      "The show's targeted audience means that your brand investment reaches people who are actively engaged in battery and energy storage decisions. There is no wasted reach: every impression is within your target market.",
      "For companies building or expanding their presence in the Indian battery market, the show is a credibility signal. Being seen alongside the sector's leading companies positions your brand as a serious market participant and accelerates trust with buyers who are evaluating new suppliers.",
    ],
    accent: "red",
  },
  {
    number: "05",
    title: "Access Investors & Partners",
    body: [
      "India Battery International Show 2026 attracts a significant investor audience — venture capital firms, angel investors, corporate investment arms, and strategic investors who are actively looking for battery and clean-tech opportunities in India.",
      "For battery startups, scale-up companies, or businesses seeking strategic capital, the show provides direct access to investors in a business-first environment. The Startup & Innovation Zone and B2B matchmaking programme help exhibitors build investor awareness and schedule direct meetings.",
      "The show is also a strong venue for identifying strategic partners — technology licensors, co-manufacturing partners, channel partners, and joint-venture candidates. Three days of concentrated industry presence creates partnership conversations that would otherwise take months of outreach.",
    ],
    accent: "cyan",
  },
  {
    number: "06",
    title: "Explore Distributor Channels",
    body: [
      "For companies entering the Indian market or expanding their distribution network, India Battery International Show 2026 provides direct access to the distributor and reseller community that serves the battery and energy storage sector.",
      "System integrators, electrical contractors, energy consultants, value-added resellers, and regional distributors attend the show to identify new products and solutions to add to their portfolios. An exhibition space puts your products in front of this entire channel community in a single engagement.",
      "The show's geographic positioning in Pune — western India's industrial hub — also provides access to distributors serving Maharashtra, Gujarat, Goa, and the Konkan-Deccan industrial belt, enabling regional distribution conversations alongside national ones.",
    ],
    accent: "blue",
  },
];

const WHATS_INCLUDED = [
  "Exhibition space with shell scheme or raw space options",
  "Company listing in the official show directory (print and digital)",
  "Listing on the India Battery International Show website",
  "Exhibitor badges for your team",
  "Access to B2B matchmaking programme",
  "Invitation to exhibitor networking sessions",
  "Access to B2B matchmaking and networking sessions",
  "Social media promotion via official show channels",
];

export default function WhyExhibitPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 pt-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Exhibit", href: "/exhibit" },
              { label: "Why Exhibit" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne font-bold text-4xl lg:text-5xl text-white leading-tight">
              Why Exhibit
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              India Battery International Show 2026 is built for business outcomes. Every element of
              the show is designed to help exhibitors generate leads, build relationships, and grow
              their market presence in India&apos;s battery and energy storage sector.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {BENEFITS.map((item, i) => (
            <div key={i} className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-1 hidden lg:block">
                <span
                  className={`font-syne font-bold text-5xl ${
                    item.accent === "cyan"
                      ? "text-brand-cyan/20"
                      : item.accent === "blue"
                      ? "text-brand-blue/20"
                      : "text-brand-red/20"
                  }`}
                >
                  {item.number}
                </span>
              </div>
              <div className="lg:col-span-3">
                <div
                  className={`w-1 h-10 rounded-full mb-4 ${
                    item.accent === "cyan"
                      ? "bg-brand-cyan"
                      : item.accent === "blue"
                      ? "bg-brand-blue"
                      : "bg-brand-red"
                  }`}
                  aria-hidden="true"
                />
                <h2 className="font-syne font-bold text-2xl text-white">{item.title}</h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                {item.body.map((para, j) => (
                  <p key={j} className="text-text-secondary text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Inclusions"
            title="What's Included with Your Exhibition Space"
            subtitle="Every exhibitor at India Battery International Show 2026 receives a comprehensive set of inclusions to maximise their participation."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {WHATS_INCLUDED.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-brand-elevated border border-brand-border rounded-lg">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                <p className="text-text-secondary text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-syne font-bold text-2xl text-white mb-4">Ready to Exhibit?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Secure your space at India Battery International Show 2026. Contact our team to discuss stall options and availability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/exhibit/book-stall"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-red hover:bg-red-700 text-white font-inter font-semibold rounded-md transition-all duration-200 hover:shadow-red-glow"
            >
              Request Exhibitor Kit
            </Link>
            <Link
              href="/download-brochure"
              className="inline-flex items-center justify-center px-8 py-4 border border-brand-border text-text-secondary hover:text-white hover:border-white font-inter font-semibold rounded-md transition-all duration-200"
            >
              Download Brochure
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
