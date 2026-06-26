import { EVENT, CONTACTS } from "@/lib/constants/event";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: EVENT.organizer.name,
    url: EVENT.organizer.website,
    contactPoint: CONTACTS.map((c) => ({
      "@type": "ContactPoint",
      telephone: c.phone,
      email: c.email,
      contactType: "sales",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
