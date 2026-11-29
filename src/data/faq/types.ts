export type Language = "en" | "ne";

export type PersonaFilter =
  | "all"
  | "student"
  | "jobseeker"
  | "startup"
  | "sme"
  | "chamber"
  | "exhibitor"
  | "sponsor";

export interface BilingualText {
  en: string;
  ne: string;
}

export interface FaqTable {
  headers: BilingualText[];
  rows: BilingualText[][];
  caption?: BilingualText;
}

export interface FaqAnswerBlock {
  paragraphs?: BilingualText[];
  bullets?: BilingualText[];
  orderedList?: BilingualText[];
  tables?: FaqTable[];
  note?: BilingualText;
  afterParagraphs?: BilingualText[];
  link?: {
    label: BilingualText;
    href: string;
    external?: boolean;
  };
}

export interface FaqQuestion {
  id: string;
  question: BilingualText;
  answer: FaqAnswerBlock;
}

export interface FaqSectionMeta {
  slug: string;
  partLabel: BilingualText;
  partNumber: string;
  title: BilingualText;
  subtitle: BilingualText;
  audience: BilingualText;
  tagline?: BilingualText;
  accent: "blue" | "amber" | "indigo" | "emerald" | "cyan" | "rose" | "teal" | "sky" | "violet";
  personas: PersonaFilter[];
  relatedPage?: {
    label: BilingualText;
    href: string;
  };
  previewImage?: {
    fit?: "cover" | "contain";
    src: string;
    alt: BilingualText;
  };
  questions: FaqQuestion[];
}

export interface KeyMetric {
  value: BilingualText;
  label: BilingualText;
}

export interface PersonaRouteCard {
  persona: PersonaFilter;
  role: BilingualText;
  readPart: BilingualText;
  targetSlug: string;
}

export interface GlossaryItem {
  term: string;
  meaning: BilingualText;
}

export interface LeadershipContact {
  name: BilingualText;
  role: BilingualText;
  phone: string;
  image?: string;
}
