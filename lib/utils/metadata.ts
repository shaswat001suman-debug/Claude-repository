import type { Metadata } from "next";
import { EVENT } from "@/lib/constants/event";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.batteryindiaexpo.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/opengraph-image`;

export function generatePageMetadata({
  title,
  description,
  path = "",
  ogImage = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const url = `${BASE_URL}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: EVENT.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
