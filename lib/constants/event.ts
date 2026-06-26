// SINGLE SOURCE OF TRUTH — All event details live here.
// Do NOT hardcode event name, dates, venue, contacts, or logo paths anywhere else.

export const EVENT = {
  name: "India Battery International Show 2026",
  nameShort: "India Battery International Show",
  nameAbbr: null, // "IBIS 2026" — DO NOT USE until officially approved
  edition: "8th Edition", // DO NOT display prominently until confirmed
  dates: {
    display: "02–03–04 October 2026",
    start: "2026-10-02",
    end: "2026-10-04",
  },
  venue: {
    name: "Auto Cluster Exhibition Center",
    area: "Chinchwad, Pimpri-Chinchwad",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
    full: "Auto Cluster Exhibition Center, Chinchwad, Pimpri-Chinchwad, Pune, India",
  },
  organizer: {
    name: "Futurex Trade Fair & Events Pvt. Ltd.",
    website: "https://www.batteryindiaexpo.com",
  },
  website: "https://www.batteryindiaexpo.com",
  sector:
    "Advanced Batteries | Energy Storage | EV Battery Systems | Recycling | BMS | Charging Technology | Power Electronics",
  tagline: "Powering India's Battery, Energy Storage & EV Technology Future",
  description:
    "A dedicated B2B platform connecting manufacturers, technology providers, buyers, investors, policymakers, and innovators across the battery and energy storage ecosystem.",
} as const;

export const CONTACTS = [
  {
    name: "Nidhi Sharma",
    phone: "+91 98718 39040",
    phoneHref: "tel:+919871839040",
    email: "nidhi@futurextrade.com",
    whatsapp: "https://wa.me/919871839040",
  },
  {
    name: "Nashra Ahmad",
    phone: "+91 92667 27580",
    phoneHref: "tel:+919266727580",
    email: "sales@futurextrade.com",
    whatsapp: "https://wa.me/919266727580",
  },
] as const;

// Safe, non-invented stats only — no invented numbers
export const SAFE_STATS = [
  { value: "3", label: "Days of Business Networking" },
  { value: "2", label: "Concurrent Industry Shows" },
  { value: "15+", label: "Exhibitor Sector Categories" },
  { value: "B2B", label: "Dedicated Industry Platform" },
] as const;

// Logo paths — place files in /public/logos/
// Logo files live in /public/logos/ with these exact filenames.
export const LOGOS = {
  mainExpo: {
    // India Battery International Show — main event logo
    // File: /public/logos/india-battery-logo.png
    src: "/logos/india-battery-logo.png",
    alt: "India Battery International Show 2026",
    // Logo has dark text on white bg — always render in white container on dark sections
    needsLightBg: true,
  },
  organizer: {
    // Futurex Trade Fair & Events Pvt. Ltd.
    // File: /public/logos/futurex-logo.png
    src: "/logos/futurex-logo.png",
    alt: "Futurex Trade Fair & Events Pvt. Ltd.",
    needsLightBg: true,
  },
  concurrent: [
    {
      // India EV International Show — co-located event
      // File: /public/logos/india-ev-logo.png
      src: "/logos/india-ev-logo.png",
      alt: "India EV International Show",
      needsLightBg: true,
    },
    {
      // India Solar International Show — concurrent event
      // File: /public/logos/india-solar-logo.png
      src: "/logos/india-solar-logo.png",
      alt: "India Solar International Show",
      needsLightBg: true,
    },
  ],
} as const;
