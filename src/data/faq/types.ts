export type FaqLocale = "ne" | "en";

export interface LocalizedText {
  ne: string;
  en: string;
}

export type AnswerBlock =
  | {
      type: "paragraph";
      text: LocalizedText;
    }
  | {
      type: "list";
      ordered?: boolean;
      title?: LocalizedText;
      items: LocalizedText[];
    }
  | {
      type: "table";
      caption?: LocalizedText;
      headers: LocalizedText[];
      rows: LocalizedText[][];
    }
  | {
      type: "note";
      variant?: "info" | "warning" | "highlight";
      label?: LocalizedText;
      text: LocalizedText;
    }
  | {
      type: "links";
      items: Array<{
        label: LocalizedText;
        value: string;
        href: string;
        external?: boolean;
      }>;
    };

export interface FaqQuestion {
  id: string;
  code: LocalizedText;
  question: LocalizedText;
  blocks: AnswerBlock[];
}

export interface FaqSection {
  id: string;
  partLabel: LocalizedText;
  partNumber: string;
  title: LocalizedText;
  audience: LocalizedText;
  tagline: LocalizedText;
  accent: "blue" | "indigo" | "emerald" | "amber" | "rose" | "cyan" | "purple" | "slate";
  relatedHref?: string;
  relatedLabel?: LocalizedText;
  questions: FaqQuestion[];
}

export interface AudienceGuideItem {
  id: string;
  who: LocalizedText;
  recommendedParts: LocalizedText;
  partIds: string[];
  visitRoute: LocalizedText;
}

export interface KeyDateItem {
  date: LocalizedText;
  event: LocalizedText;
  refCode: string;
  targetQuestionId: string;
}

export interface GlossaryItem {
  term: string;
  meaning: LocalizedText;
}
