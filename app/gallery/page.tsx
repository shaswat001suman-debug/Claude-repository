import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Battery, Factory, Handshake, Lightbulb, Network, Zap } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { generatePageMetadata } from "@/lib/utils/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Gallery | India Battery International Show 2026",
  description:
    "Gallery for India Battery International Show 2026. Exhibition floor, product showcase, business meetings, technology demos, networking, and innovation zone visuals.",
  path: "/gallery",
});

const ITEMS = [
  { title: "Exhibition Floor", icon: Factory, image: "/images/gallery/exhibition-floor.webp", desc: "Large-format views of exhibitor booths, sourcing activity, and show-floor movement." },
  { title: "Product Showcase", icon: Battery, image: "/images/gallery/product-showcase.webp", desc: "Battery cells, packs, BMS, storage systems, charging, recycling, and clean-tech solutions." },
  { title: "Business Meetings", icon: Handshake, image: "/images/gallery/business-meetings.webp", desc: "Purpose-built spaces for qualified buyer, exhibitor, sourcing, and partnership conversations." },
  { title: "Technology Demos", icon: Zap, image: "/images/expo/battery-expo-business.webp", desc: "Live demonstrations and product interactions across the battery and EV power ecosystem." },
  { title: "Networking", icon: Network, image: "/images/expo/battery-expo-showfloor-hero.webp", desc: "Focused business interactions for manufacturers, OEMs, utilities, fleets, and investors." },
  { title: "Innovation Zone", icon: Lightbulb, image: "/images/gallery/product-showcase.webp", desc: "Founder and investor-friendly showcase space for practical clean-tech innovation." },
];

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff_0%,#f8fafc_54%,#eefdf5_100%)] pt-32 pb-20">
        <div className="absolute inset-0 bg-grid-static opacity-70" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <div className="mt-8 max-w-3xl">
            <h1 className="font-syne text-4xl font-extrabold leading-tight text-brand-ink lg:text-6xl">
              Gallery
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Glimpses from the show floor will be updated soon with exhibition activity,
              product showcases, business meetings, technology demos, networking, and innovation highlights.
            </p>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Show Glimpses"
            title="Show-floor categories ready for the 2026 gallery."
            subtitle="A clean preview of the visual moments visitors and exhibitors can expect from the exhibition."
            light
            className="mb-10"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className={`expect-card expect-${index % 3 === 0 ? "red" : index % 3 === 1 ? "green" : "navy"}`}>
                  <div className="expect-visual">
                    <Image
                      src={item.image}
                      alt={`${item.title} gallery visual for India Battery International Show`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="expect-image"
                    />
                    <div className="visual-lines" aria-hidden="true" />
                    <Icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/contact" className="btn-primary">
              Share Event Photos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
