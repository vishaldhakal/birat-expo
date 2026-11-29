"use client";

import { Search, Download } from "lucide-react";
import { BilingualText, Language } from "@/data/faq";
import { LanguageToggle, t } from "./faq-theme";

interface FaqHeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  totalQuestions?: number;
  showSearch?: boolean;
  sectionTitle?: BilingualText;
  sectionSubtitle?: BilingualText;
}

export function FaqHero({ lang, onLangChange, searchQuery = "", onSearchChange, totalQuestions, showSearch = true, sectionTitle, sectionSubtitle }: FaqHeroProps) {
  return <header className="faq-hero border-b border-blue-100 bg-blue-50/40">
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">{lang === "en" ? "Birat Expo 2026 / Help & information" : "बिराट एक्स्पो २०२६ / सहयोग र जानकारी"}</p>
        <LanguageToggle lang={lang} onChange={onLangChange} variant="light" />
      </div>
      <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">{sectionTitle ? t(sectionTitle, lang) : lang === "en" ? "How can we help you?" : "हामी तपाईँलाई कसरी सहयोग गर्न सक्छौँ?"}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{sectionSubtitle ? t(sectionSubtitle, lang) : lang === "en" ? "Find answers about visiting, participating and making the most of Birat Expo. Choose a topic or search the official guide." : "बिराट एक्स्पोको भ्रमण र सहभागितासम्बन्धी उत्तरहरू खोज्नुहोस्। विषय छान्नुहोस् वा आधिकारिक निर्देशिकामा खोज्नुहोस्।"}</p>
      {showSearch && onSearchChange && <div className="relative mt-7 max-w-2xl">
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-slate-400" />
        <input aria-label={lang === "en" ? "Search FAQ" : "प्रश्नोत्तर खोज्नुहोस्"} type="search" value={searchQuery} onChange={event => onSearchChange(event.target.value)} placeholder={lang === "en" ? "Search questions, topics or keywords…" : "प्रश्न, विषय वा शब्द खोज्नुहोस्…"} className="w-full rounded-lg border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-base text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100" />
      </div>}
      {!sectionTitle && <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
        <span>{totalQuestions} {lang === "en" ? "answers · English & नेपाली" : "उत्तर · English र नेपाली"}</span>
        <a href="/FAQ%20final.pdf" download className="inline-flex items-center gap-2 font-medium text-blue-700 hover:underline"><Download aria-hidden="true" className="h-4 w-4" />{lang === "en" ? "Download FAQ booklet" : "प्रश्नोत्तर पुस्तिका डाउनलोड"}</a>
      </div>}
    </div>
  </header>;
}
