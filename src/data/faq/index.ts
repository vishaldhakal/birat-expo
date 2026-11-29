import {
  AUDIENCE_GUIDE,
  BOOKLET_META,
  KEY_DATES,
  PART_1_SECTION,
  SUMMIT_SCHEDULE_NOTE,
} from "./welcome-and-general";
import { PART_2_SECTION, PART_3_SECTION, PART_4_SECTION } from "./platforms-faq";
import { PART_5_SECTION, PART_6_SECTION } from "./summit-and-exhibition";
import {
  FINAL_MESSAGE,
  GLOSSARY_ITEMS,
  PART_7_SECTION,
  PART_8_SECTION,
  PART_9_SECTION,
  PART_10_SECTION,
} from "./impact-map-sponsors-contacts";
import { FaqSection } from "./types";

export * from "./types";
export {
  AUDIENCE_GUIDE,
  BOOKLET_META,
  FINAL_MESSAGE,
  GLOSSARY_ITEMS,
  KEY_DATES,
  SUMMIT_SCHEDULE_NOTE,
};

export const FAQ_SECTIONS: FaqSection[] = [
  PART_1_SECTION,
  PART_2_SECTION,
  PART_3_SECTION,
  PART_4_SECTION,
  PART_5_SECTION,
  PART_6_SECTION,
  PART_7_SECTION,
  PART_8_SECTION,
  PART_9_SECTION,
  PART_10_SECTION,
];
