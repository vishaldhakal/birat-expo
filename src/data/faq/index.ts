import {
  BOOKLET_META,
  EXPO_AT_A_GLANCE,
  FIVE_PLATFORMS_TABLE,
  HERO_METRICS,
  KEY_DATES_TABLE,
  ORGANIZER_TARGETS_TABLE,
  PART_1_GENERAL,
  PERSONA_GUIDE,
} from "./welcome-and-general";
import {
  PART_2_LEARN_AND_WORK,
  PART_3_STARTUP_PAVILION,
  PART_4_BDS_CONNECT,
} from "./platforms";
import {
  PART_5_BUSINESS_SUMMIT,
  PART_6_EXHIBITION,
} from "./summit-and-exhibition";
import {
  CLOSING_MESSAGE,
  GLOSSARY_ITEMS,
  LEADERSHIP_CONTACTS,
  PART_7_IMPACT,
  PART_8_VISIT_PLAN,
  PART_9_SPONSORS,
  PART_10_CONTACT,
} from "./impact-visit-sponsors-contact";
import { BilingualText, FaqSectionMeta, PersonaFilter } from "./types";

export * from "./types";
export {
  BOOKLET_META,
  CLOSING_MESSAGE,
  EXPO_AT_A_GLANCE,
  FIVE_PLATFORMS_TABLE,
  GLOSSARY_ITEMS,
  HERO_METRICS,
  KEY_DATES_TABLE,
  LEADERSHIP_CONTACTS,
  ORGANIZER_TARGETS_TABLE,
  PERSONA_GUIDE,
};

export const FAQ_QUESTION_SECTIONS: FaqSectionMeta[] = [
  PART_1_GENERAL,
  PART_2_LEARN_AND_WORK,
  PART_3_STARTUP_PAVILION,
  PART_4_BDS_CONNECT,
  PART_5_BUSINESS_SUMMIT,
  PART_6_EXHIBITION,
  PART_7_IMPACT,
  PART_8_VISIT_PLAN,
  PART_9_SPONSORS,
  PART_10_CONTACT,
];

export interface FaqDirectoryEntry {
  slug: string;
  partNumber: string;
  partLabel: BilingualText;
  title: BilingualText;
  shortTitle: BilingualText;
  description: BilingualText;
  questionCount?: number;
}

export const ALL_FAQ_PAGES: FaqDirectoryEntry[] = [
  {
    slug: "welcome-guide",
    partNumber: "0",
    partLabel: { en: "Part 0", ne: "भाग ०" },
    title: {
      en: "Welcome, Expo at a Glance & Key Dates",
      ne: "स्वागत र प्रयोग-निर्देशिका",
    },
    shortTitle: { en: "Welcome & Key Dates", ne: "स्वागत र मिति" },
    description: {
      en: "Expo overview, who should read which part, 5 platforms, organizer targets & full milestone calendar",
      ne: "एक्स्पो एक नजरमा, तपाईँले पढ्नुपर्ने भाग, पाँच अवसर-प्लेटफर्म, लक्ष्य र मुख्य मितिहरू",
    },
  },
  ...FAQ_QUESTION_SECTIONS.map((s) => ({
    slug: s.slug,
    partNumber: s.partNumber,
    partLabel: s.partLabel,
    title: s.title,
    shortTitle: s.title,
    description: s.audience,
    questionCount: s.questions.length,
  })),
  {
    slug: "glossary",
    partNumber: "A–Z",
    partLabel: { en: "Glossary", ne: "क–ख" },
    title: {
      en: "Glossary, Abbreviations & Closing Message",
      ne: "शब्दावली, अन्तिम सन्देश र नेतृत्व सम्पर्क",
    },
    shortTitle: { en: "Glossary & Leadership", ne: "शब्दावली र सन्देश" },
    description: {
      en: "22 key abbreviations & terms (BIC, BDS, SGB, Q-HSEF, Opportunity Wall...) plus CIM leadership contacts",
      ne: "२२ मुख्य संक्षिप्त रूप र शब्दार्थ, अन्तिम सन्देश तथा आयोजक नेतृत्वको सम्पर्क",
    },
  },
];

export const PERSONA_FILTERS: { id: PersonaFilter; label: BilingualText }[] = [
  { id: "all", label: { en: "All Visitors", ne: "सबै" } },
  { id: "student", label: { en: "Students & Schools", ne: "विद्यार्थी / विद्यालय" } },
  { id: "jobseeker", label: { en: "Job Seekers", ne: "रोजगारी खोज्ने युवा" } },
  { id: "startup", label: { en: "Startups & Innovators", ne: "स्टार्टअप / नवप्रवर्तक" } },
  { id: "sme", label: { en: "SMEs & Women Entrepreneurs", ne: "साना/मझौला र महिला उद्यमी" } },
  { id: "chamber", label: { en: "Chambers & Investors", ne: "चेम्बर / लगानीकर्ता" } },
  { id: "exhibitor", label: { en: "Exhibitors & Stalls", ne: "स्टल प्रदर्शक" } },
  { id: "sponsor", label: { en: "Sponsors & Partners", ne: "प्रायोजक / साझेदार" } },
];

export function getFaqSectionBySlug(slug: string): FaqSectionMeta | undefined {
  return FAQ_QUESTION_SECTIONS.find((section) => section.slug === slug);
}

export function getTotalFaqCount(): number {
  return FAQ_QUESTION_SECTIONS.reduce((acc, s) => acc + s.questions.length, 0);
}
