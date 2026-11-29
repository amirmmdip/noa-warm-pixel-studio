/**
 * Central site configuration.
 * Replace the placeholder URLs below with NOA's real domain and accounts.
 */
export const siteConfig = {
  name: "NOA",
  // Production domain, used for the canonical URL, sitemap and Open Graph tags.
  url: "https://noa.agency",
  contact: {
    // WhatsApp click-to-chat link: https://wa.me/<country code + number, digits only>
    whatsapp: "https://wa.me/989000000000",
    instagram: "https://instagram.com/noa.agency",
  },
} as const;

export const sectionIds = {
  intro: "intro",
  services: "services",
  work: "work",
  growth: "growth",
  process: "process",
  stack: "stack",
  contact: "contact",
} as const;

export type SectionKey = keyof typeof sectionIds;
