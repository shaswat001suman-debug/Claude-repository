export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Exhibit",
    href: "/exhibit",
    children: [
      { label: "Why Exhibit", href: "/exhibit/why-exhibit" },
      { label: "Exhibitor Profile", href: "/exhibit/exhibitor-profile" },
      { label: "Book a Stall", href: "/exhibit/book-stall" },
    ],
  },
  {
    label: "Visit",
    href: "/visit",
    children: [
      { label: "Visitor Profile", href: "/visit/visitor-profile" },
      { label: "Register", href: "/visit/register" },
    ],
  },
  { label: "Sponsor", href: "/sponsor" },
  { label: "Why Pune", href: "/why-pune" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const CTA_LINKS = {
  bookStall: { label: "Book Your Stall", href: "/exhibit/book-stall" },
  register: { label: "Register as Visitor", href: "/visit/register" },
  brochure: { label: "Download Brochure", href: "/download-brochure" },
  sponsor: { label: "Become a Sponsor", href: "/sponsor" },
} as const;
