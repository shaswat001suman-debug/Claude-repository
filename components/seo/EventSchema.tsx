import { EVENT } from "@/lib/constants/event";

export function EventSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: EVENT.name,
    description: EVENT.description,
    startDate: EVENT.dates.start,
    endDate: EVENT.dates.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: EVENT.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: EVENT.venue.area,
        addressLocality: EVENT.venue.city,
        addressRegion: EVENT.venue.state,
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: EVENT.organizer.name,
      url: EVENT.organizer.website,
    },
    url: EVENT.website,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
