"use client";

import Image from "next/image";
import { ArrowDown, Search, Download, BookOpen } from "lucide-react";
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
  return <header className="faq-hero">
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="faq-eyebrow">{lang === "en" ? "BIRAT EXPO 2026 / THE OFFICIAL FAQ GUIDE" : "बिराट एक्स्पो २०२६ / आधिकारिक प्रश्नोत्तर पुस्तिका"}</p>
        <LanguageToggle lang={lang} onChange={onLangChange} variant="light" />
      </div>
      <div className="faq-cover-grid">
        <div className="min-w-0">
          <span className="faq-cover-label"><BookOpen size={17} aria-hidden="true" />{lang === "en" ? "Your guide to opportunities" : "अवसरसम्म पुग्ने तपाईँको मार्गदर्शक"}</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-snug tracking-tight md:text-5xl">{sectionTitle ? t(sectionTitle, lang) : lang === "en" ? "Your questions.\nNew possibilities." : "तपाईँका प्रश्न।\nअवसरका ढोका।"}</h1>
          <p className="faq-cover-description">{sectionSubtitle ? t(sectionSubtitle, lang) : lang === "en" ? "From learning and careers to starting a business. Explore the Expo, find your platform and plan your next step with this guide." : "सिकाइ र रोजगारीदेखि आफ्नै उद्यमसम्म। एक्स्पोलाई चिन्नुहोस्, आफ्नो अवसर खोज्नुहोस् र यो पुस्तिकासँगै अर्को कदम चाल्नुहोस्।"}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={sectionTitle ? "#faq-reading" : "#faq-topics"} className="faq-cta faq-cta-primary">{lang === "en" ? "Explore the guide" : "पुस्तिका पढ्नुहोस्"}<ArrowDown size={16} aria-hidden="true" /></a>
            <a href="/FAQ%20final.pdf" download className="faq-cta faq-cta-outline"><Download size={16} aria-hidden="true" />{lang === "en" ? "Download PDF" : "PDF डाउनलोड"}</a>
          </div>
          {showSearch && onSearchChange && <div className="relative mt-7 max-w-2xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-slate-400" />
            <input aria-label={lang === "en" ? "Search FAQ" : "प्रश्नोत्तर खोज्नुहोस्"} type="search" value={searchQuery} onChange={event => onSearchChange(event.target.value)} placeholder={lang === "en" ? "Search questions or topics…" : "प्रश्न वा विषय खोज्नुहोस्…"} className="w-full rounded-lg border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-base text-slate-900 focus:outline-none" />
          </div>}
          {totalQuestions !== undefined && <p className="mt-3 text-sm text-slate-600">{totalQuestions.toLocaleString(lang === "ne" ? "ne-NP" : "en-US")} {lang === "en" ? "answers · One guide · English & नेपाली" : "उत्तर · एउटै पुस्तिका · नेपाली र English"}</p>}
        </div>
        <div className="faq-cover-art">
          <p className="faq-mascot-message">{lang === "en" ? "Let’s find your opportunity!" : "आउनुहोस्, आफ्नो अवसर खोजौँ!"}</p>
          <Image src="/mascot-2026.png" alt={lang === "en" ? "Birat Expo dolphin mascot welcomes you" : "तपाईँलाई स्वागत गर्दै बिराट एक्स्पोको डल्फिन मस्कट"} width={516} height={484} priority className="faq-cover-mascot" sizes="(max-width: 767px) 280px, 400px" />
          <div className="faq-cover-caption"><span>FAQ</span><span>{lang === "en" ? "A booklet of possibilities" : "प्रश्नोत्तर र सम्भावनाको पुस्तिका"}</span></div>
        </div>
      </div>
      <div className="faq-cover-footer"><span>{lang === "en" ? "9th edition · Biratnagar, Nepal" : "नवौँ संस्करण · विराटनगर, नेपाल"}</span><span>{lang === "en" ? "Connecting opportunities, creating impact." : "आशा, आशासँगै अवसर !!"}</span></div>
    </div>
  </header>;
}
