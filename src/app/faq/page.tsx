import type { Metadata } from "next";
import FaqHubView from "@/components/faq/faq-hub-view";

export const metadata: Metadata = {
  title: "FAQ — Birat Expo 2026 | Official Guide & Q&A",
  description:
    "Comprehensive FAQ and guide for Birat Expo 2026 — Learn and Work Platform, Startup Pavilion, BDS Connect, Birat Business Summit, Exhibition Stalls, Venue, Contact and more. Bilingual (English & Nepali). Organized by Chamber of Industries Morang.",
  openGraph: {
    title: "Birat Expo 2026 — Official FAQ & Guide",
    description:
      "Official Q&A for Birat Expo 2026: 10 sections, 70+ questions, bilingual. 17–26 Dec 2026, Biratnagar.",
    url: "https://biratexpo.cim.org.np/faq",
    images: ["/birat-expo-2026/biratexpo2026.jpeg"],
  },
};

export default function FaqPage() {
  return <FaqHubView />;
}
