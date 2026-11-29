"use client";

import React from "react";
import { Search, MessageCircleQuestion } from "lucide-react";
import { BOOKLET_META, Language } from "@/data/faq";
import { LanguageToggle, t } from "./faq-theme";

interface FaqHeroProps {
  lang: Language;
  onLangChange: (l: Language) => void;
  searchQuery?: string;
  onSearchChange?: (v: string) => void;
  totalQuestions?: number;
  showSearch?: boolean;
  /** Pass for section-specific hero */
  sectionTitle?: { en: string; ne: string };
  sectionSubtitle?: { en: string; ne: string };
  accentClass?: string;
}

export const FaqHero: React.FC<FaqHeroProps> = ({
  lang,
  onLangChange,
  searchQuery = "",
  onSearchChange,
  totalQuestions,
  showSearch = true,
  sectionTitle,
  sectionSubtitle,
  accentClass = "from-[#0F4796] via-[#1a5bbf] to-[#0F4796]",
}) => {
  const isSectionHero = !!sectionTitle;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${accentClass} text-white`}
    >
      {/* Decorative blurred blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-yellow-400/15 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 md:px-8 py-14 md:py-20 max-w-6xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white/80 uppercase tracking-wider">
            <MessageCircleQuestion className="w-4 h-4 text-yellow-300" />
            <span>{lang === "en" ? t(BOOKLET_META.edition, lang) : t(BOOKLET_META.edition, lang)}</span>
          </div>
          <LanguageToggle lang={lang} onChange={onLangChange} variant="dark" />
        </div>

        {/* Title block */}
        <div className="max-w-3xl">
          {isSectionHero ? (
            <>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-3">
                {t(sectionTitle!, lang)}
              </h1>
              {sectionSubtitle && (
                <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                  {t(sectionSubtitle, lang)}
                </p>
              )}
            </>
          ) : (
            <>
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-300/40 text-yellow-200 text-xs font-bold uppercase tracking-wider mb-4">
                {lang === "en" ? "Official FAQ & Guide" : "आधिकारिक FAQ र निर्देशिका"}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
                {lang === "en" ? (
                  <>
                    Birat Expo 2026{" "}
                    <span className="text-yellow-300">FAQ</span>
                  </>
                ) : (
                  <>
                    बिराट एक्स्पो २०२६{" "}
                    <span className="text-yellow-300">प्रश्नोत्तर</span>
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-2">
                {t(BOOKLET_META.intro, lang)}
              </p>

              {totalQuestions && (
                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm text-xs font-bold">
                    {totalQuestions}+{" "}
                    {lang === "en" ? "Questions Answered" : "प्रश्नोत्तर"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm text-xs font-bold">
                    {lang === "en" ? "10 Sections" : "१० खण्ड"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm text-xs font-bold">
                    {lang === "en" ? "Bilingual EN + नेपाली" : "द्विभाषिक EN + नेपाली"}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Search */}
        {showSearch && onSearchChange && (
          <div className="mt-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Search questions, topics, or keywords…"
                    : "प्रश्न, विषय वा शब्द खोज्नुहोस्…"
                }
                className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 cursor-pointer font-semibold"
                >
                  {lang === "en" ? "Clear" : "हटाउनुहोस्"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
