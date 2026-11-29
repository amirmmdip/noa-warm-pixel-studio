import type { ProjectId } from "@/config/portfolio";
import type { SectionKey } from "@/config/site";

export type Locale = "fa" | "en";

interface TitledText {
  title: string;
  text: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: Record<Exclude<SectionKey, "contact" | "intro" | "stack">, string>;
  header: {
    cta: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    otherLanguage: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    lines: string[];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    highlights: string[];
  };
  intro: { eyebrow: string; title: string; paragraphs: string[]; principles: TitledText[] };
  services: { eyebrow: string; title: string; description: string; items: TitledText[] };
  portfolio: {
    eyebrow: string;
    title: string;
    note: string;
    demoBadge: string;
    previous: string;
    next: string;
    showProject: string;
    projects: Record<ProjectId, { title: string; category: string; imageAlt: string }>;
  };
  growth: {
    eyebrow: string;
    title: string;
    description: string;
    controlsTitle: string;
    inputs: { visits: string; conversion: string; leadValue: string; growth: string };
    results: { views: string; conversion: string; leads: string; revenue: string };
    chartTitle: string;
    chartCaption: string;
    monthShort: string;
    currency: string;
    disclaimer: string;
  };
  process: { eyebrow: string; title: string; steps: TitledText[] };
  stack: { eyebrow: string; title: string; description: string; roles: Record<string, string> };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    whatsapp: string;
    whatsappHint: string;
    instagram: string;
    instagramHint: string;
  };
  footer: { tagline: string; rights: string; backToTop: string; floatingCta: string };
}
