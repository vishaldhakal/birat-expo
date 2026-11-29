"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import {
  FAQ_QUESTION_SECTIONS,
  Language,
  FaqSectionMeta,
} from "@/data/faq";
import { ACCENT_STYLES, LanguageToggle, t } from "./faq-theme";
import { FaqHero } from "./faq-hero";
import { FaqSectionBlock } from "./faq-section-block";
import { FaqGlossaryAndClosing } from "./faq-glossary-and-closing";
import { FaqWelcomeGuide } from "./faq-welcome-guide";

const ACCENT_TO_GRADIENT: Record<FaqSectionMeta["accent"], string> = {
  blue: "from-[#0F4796] via-[#1a5bbf] to-[#0F4796]",
  amber: "from-amber-700 via-amber-600 to-amber-700",
  cyan: "from-cyan-700 via-cyan-600 to-cyan-700",
  emerald: "from-emerald-700 via-emerald-600 to-emerald-700",
  indigo: "from-indigo-700 via-indigo-600 to-indigo-700",
  rose: "from-rose-700 via-rose-600 to-rose-700",
  teal: "from-teal-700 via-teal-600 to-teal-700",
  sky: "from-sky-700 via-sky-600 to-sky-700",
  violet: "from-violet-700 via-violet-600 to-violet-700",
};

interface FaqSectionPageViewProps {
  slug: string;
}

export const FaqSectionPageView: React.FC<FaqSectionPageViewProps> = ({ slug }) => {
  const [lang, setLang] = useState<Language>("en");

  // Welcome Guide special case
  const isWelcomeGuide = slug === "welcome-guide";
  const isGlossary = slug === "glossary";

  const section = isWelcomeGuide || isGlossary
    ? null
    : FAQ_QUESTION_SECTIONS.find((s) => s.slug === slug);

  // Sibling sections for prev/next nav
  const currentIdx = FAQ_QUESTION_SECTIONS.findIndex((s) => s.slug === slug);
  const prevSection = currentIdx > 0 ? FAQ_QUESTION_SECTIONS[currentIdx - 1] : null;
  const nextSection =
    currentIdx < FAQ_QUESTION_SECTIONS.length - 1
      ? FAQ_QUESTION_SECTIONS[currentIdx + 1]
      : null;

  if (!isWelcomeGuide && !isGlossary && !section) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl font-black text-slate-900">Section not found</p>
          <Link href="/faq" className="text-blue-600 font-bold underline">
            ← Back to FAQ Hub
          </Link>
        </div>
      </div>
    );
  }

  const gradient =
    section ? ACCENT_TO_GRADIENT[section.accent] : ACCENT_TO_GRADIENT.blue;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Topbar with lang toggle — below hero */}
      {section ? (
        <FaqHero
          lang={lang}
          onLangChange={setLang}
          showSearch={false}
          sectionTitle={section.title}
          sectionSubtitle={section.subtitle}
          accentClass={gradient}
        />
      ) : (
        <FaqHero
          lang={lang}
          onLangChange={setLang}
          showSearch={false}
          sectionTitle={
            isWelcomeGuide
              ? { en: "Welcome, Expo at a Glance & Key Dates", ne: "स्वागत र मुख्य मितिहरू" }
              : { en: "Glossary, Closing & Leadership Contacts", ne: "शब्दावली र अन्तिम सन्देश" }
          }
          sectionSubtitle={
            isWelcomeGuide
              ? {
                  en: "5 Platforms · Targets · Key Milestone Calendar · Who Should Read Which Part",
                  ne: "५ प्लेटफर्म · लक्ष्य · मुख्य मितिहरू · तपाईँले पढ्नुपर्ने भाग",
                }
              : {
                  en: "22 abbreviations and key terms explained in EN + नेपाली",
                  ne: "22 मुख्य शब्दावली EN + नेपाली मा",
                }
          }
          accentClass={ACCENT_TO_GRADIENT.blue}
        />
      )}

      <div className="container mx-auto px-4 md:px-8 py-6 md:py-10 max-w-5xl space-y-6">
        {/* Breadcrumb + lang switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-1 text-xs font-medium text-slate-500 flex-wrap">
            <Link href="/" className="hover:text-blue-600 transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/faq" className="hover:text-blue-600 transition">FAQ Hub</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-800 font-bold">
              {section ? t(section.partLabel, lang) : (isWelcomeGuide ? "Welcome Guide" : "Glossary")}
            </span>
          </nav>

          <LanguageToggle lang={lang} onChange={setLang} variant="light" />
        </div>

        {/* Main content */}
        {isWelcomeGuide && (
          <FaqWelcomeGuide lang={lang} showDedicatedLink={false} />
        )}

        {isGlossary && (
          <FaqGlossaryAndClosing lang={lang} />
        )}

        {section && (
          <FaqSectionBlock
            section={section}
            lang={lang}
            defaultOpenAll
            showDedicatedPageLink={false}
          />
        )}

        {/* Prev / Next nav */}
        {!isWelcomeGuide && !isGlossary && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4">
            {prevSection ? (
              <Link
                href={`/faq/${prevSection.slug}`}
                className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition text-sm font-bold text-slate-700 group max-w-xs"
              >
                <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
                <div className="text-left min-w-0">
                  <div className="text-xs text-slate-400 uppercase tracking-wide">
                    {lang === "en" ? "Previous" : "अघिल्लो"}
                  </div>
                  <div className="truncate">{t(prevSection.title, lang)}</div>
                </div>
              </Link>
            ) : (
              <Link
                href="/faq/welcome-guide"
                className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition text-sm font-bold text-slate-700 group"
              >
                <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{lang === "en" ? "Welcome Guide" : "स्वागत निर्देशिका"}</span>
              </Link>
            )}

            {nextSection ? (
              <Link
                href={`/faq/${nextSection.slug}`}
                className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition text-sm font-bold text-slate-700 group max-w-xs text-right ml-auto"
              >
                <div className="text-right min-w-0">
                  <div className="text-xs text-slate-400 uppercase tracking-wide">
                    {lang === "en" ? "Next" : "अर्को"}
                  </div>
                  <div className="truncate">{t(nextSection.title, lang)}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
              </Link>
            ) : (
              <Link
                href="/faq/glossary"
                className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition text-sm font-bold text-slate-700 group ml-auto"
              >
                <span>{lang === "en" ? "Glossary & Closing" : "शब्दावली र अन्तिम सन्देश"}</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
              </Link>
            )}
          </div>
        )}

        {/* Back to hub */}
        <div className="text-center pt-2">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "en" ? "Back to Full FAQ Hub" : "पूर्ण FAQ Hub मा जानुहोस्"}
          </Link>
        </div>
      </div>
    </div>
  );
};
