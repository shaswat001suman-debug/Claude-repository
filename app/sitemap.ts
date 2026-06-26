import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.batteryindiaexpo.com";

// Phase 1 pages (live)
const PHASE1_ROUTES = [
  { url: "/", priority: 1.0, changeFrequency: "weekly" },
  { url: "/about", priority: 0.9, changeFrequency: "monthly" },
  { url: "/why-pune", priority: 0.7, changeFrequency: "monthly" },
  { url: "/exhibit", priority: 0.95, changeFrequency: "weekly" },
  { url: "/exhibit/why-exhibit", priority: 0.85, changeFrequency: "monthly" },
  { url: "/exhibit/exhibitor-profile", priority: 0.8, changeFrequency: "monthly" },
  { url: "/exhibit/book-stall", priority: 0.95, changeFrequency: "weekly" },
  { url: "/visit", priority: 0.9, changeFrequency: "weekly" },
  { url: "/visit/visitor-profile", priority: 0.75, changeFrequency: "monthly" },
  { url: "/visit/register", priority: 0.9, changeFrequency: "weekly" },
  { url: "/sponsor", priority: 0.9, changeFrequency: "weekly" },
  { url: "/download-brochure", priority: 0.85, changeFrequency: "monthly" },
  { url: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { url: "/gallery", priority: 0.75, changeFrequency: "monthly" },
  { url: "/faqs", priority: 0.7, changeFrequency: "monthly" },
  { url: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { url: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PHASE1_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency as MetadataRoute.Sitemap[0]["changeFrequency"],
    priority: route.priority,
  }));
}
