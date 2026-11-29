"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, Info, Layers, Target } from "lucide-react";
import {
  BOOKLET_META,
  EXPO_AT_A_GLANCE,
  FIVE_PLATFORMS_TABLE,
  KEY_DATES_TABLE,
  Language,
  ORGANIZER_TARGETS_TABLE,
  PERSONA_GUIDE,
} from "@/data/faq";
import { FaqDataTable, t } from "./faq-theme";

interface FaqWelcomeGuideProps {
  lang: Language;
  onJumpToSection?: (slug: string) => void;
  showDedicatedLink?: boolean;
}

export const FaqWelcomeGuide: React.FC<FaqWelcomeGuideProps> = ({
  lang,
  onJumpToSection,
  showDedicatedLink = true,
}) => {
  return (
    <section
      id="section-welcome-guide"
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0F4796] to-[#1D5BB5] px-6 py-6 sm:px-8 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-yellow-400 text-slate-950 font-black text-lg shadow-sm">
              0
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-yellow-300">
                {lang === "en" ? "Part 0 · Welcome & User Guide" : "भाग ० · स्वागत र प्रयोग-निर्देशिका"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {lang === "en"
                  ? "From Fair to Expo: Quick Orientation & Key Dates"
                  : "मेलाबाट एक्स्पोसम्म: अवसरहरू जोड्ने नयाँ अवधारणासहित बिराट एक्स्पो २०२६"}
              </h2>
            </div>
          </div>

          {showDedicatedLink && (
            <Link
              href="/faq/welcome-guide"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold transition"
            >
              {lang === "en" ? "Open Dedicated Page" : "छुट्टै पृष्ठ खोल्नुहोस्"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Intro & Summit Call Notice */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 sm:p-5 flex gap-3 items-start">
          <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
            {t(BOOKLET_META.summitNotice, lang)}
          </p>
        </div>

        {/* Which Part Should You Read? Interactive Persona Cards */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {lang === "en" ? "Which Part Should You Read?" : "तपाईँले पढ्नुपर्ने भाग"}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PERSONA_GUIDE.map((item, idx) => {
              const content = (
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-blue-50/70 hover:border-blue-300 p-4 transition-all flex flex-col justify-between gap-2 text-left group">
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {t(item.role, lang)}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {t(item.readPart, lang)}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600">
                    {lang === "en" ? "Go to section" : "भागमा जानुहोस्"}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              );

              return onJumpToSection ? (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onJumpToSection(item.targetSlug)}
                  className="cursor-pointer text-left h-full"
                >
                  {content}
                </button>
              ) : (
                <Link key={idx} href={`/faq/${item.targetSlug}`} className="h-full block">
                  {content}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Expo at a Glance + Organizer Targets */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-blue-600" />
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lang === "en" ? "Expo at a Glance" : "एक्स्पो एक नजरमा"}
              </h3>
            </div>
            <FaqDataTable table={EXPO_AT_A_GLANCE} lang={lang} />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-emerald-600" />
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lang === "en" ? "Targets Set by Organizer" : "आयोजकले राखेका लक्ष्य"}
              </h3>
            </div>
            <FaqDataTable table={ORGANIZER_TARGETS_TABLE} lang={lang} />
          </div>
        </div>

        {/* Five Opportunity Platforms */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-4 h-4 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === "en" ? "Five Opportunity Platforms" : "पाँच अवसर-प्लेटफर्म"}
            </h3>
          </div>
          <FaqDataTable table={FIVE_PLATFORMS_TABLE} lang={lang} />
        </div>

        {/* Key Dates */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-rose-600" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === "en" ? "Key Dates & Milestones" : "मुख्य मितिहरू"}
            </h3>
          </div>
          <FaqDataTable table={KEY_DATES_TABLE} lang={lang} />
        </div>
      </div>
    </section>
  );
};
