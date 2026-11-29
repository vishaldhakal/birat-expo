"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  MessageCircleQuestion,
  SlidersHorizontal,
} from "lucide-react";
import {
  ALL_FAQ_PAGES,
  FAQ_QUESTION_SECTIONS,
  PERSONA_FILTERS,
  Language,
  PersonaFilter,
  getTotalFaqCount,
  FaqSectionMeta,
} from "@/data/faq";
import { ACCENT_STYLES, LanguageToggle, t } from "@/components/faq/faq-theme";
import { FaqHero } from "@/components/faq/faq-hero";
import { FaqWelcomeGuide } from "@/components/faq/faq-welcome-guide";
import { FaqSectionBlock } from "@/components/faq/faq-section-block";
import { FaqGlossaryAndClosing } from "@/components/faq/faq-glossary-and-closing";

export default function FaqHubView() {
  const [lang, setLang] = useState<Language>("en");
  const [persona, setPersona] = useState<PersonaFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const totalQ = getTotalFaqCount();

  // Filter + search
  const filteredSections: { section: FaqSectionMeta; matchedQIds: string[] }[] =
    useMemo(() => {
      const q = searchQuery.trim().toLowerCase();

      return FAQ_QUESTION_SECTIONS.map((section) => {
        // persona filter
        if (persona !== "all" && !section.personas.includes(persona)) {
          return { section, matchedQIds: [] };
        }

        if (!q) {
          return {
            section,
            matchedQIds: section.questions.map((qitem) => qitem.id),
          };
        }

        // text search across both languages
        const matchedQIds = section.questions
          .filter((qitem) => {
            const haystack = [
              qitem.question.en,
              qitem.question.ne,
              ...(qitem.answer.paragraphs?.flatMap((p) => [p.en, p.ne]) ?? []),
              ...(qitem.answer.bullets?.flatMap((b) => [b.en, b.ne]) ?? []),
              ...(qitem.answer.afterParagraphs?.flatMap((p) => [p.en, p.ne]) ?? []),
              ...(qitem.answer.note ? [qitem.answer.note.en, qitem.answer.note.ne] : []),
              ...(qitem.answer.tables?.flatMap((tbl) =>
                tbl.rows.flatMap((row) => row.flatMap((cell) => [cell.en, cell.ne]))
              ) ?? []),
            ]
              .join(" ")
              .toLowerCase();
            return haystack.includes(q);
          })
          .map((qitem) => qitem.id);

        return { section, matchedQIds };
      }).filter((entry) => entry.matchedQIds.length > 0);
    }, [persona, searchQuery]);

  const activeSectionCount = filteredSections.length;

  const scrollToSection = (slug: string) => {
    const el = document.getElementById(`section-${slug}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <FaqHero
        lang={lang}
        onLangChange={setLang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalQuestions={totalQ}
        showSearch
      />

      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12 space-y-8 md:space-y-12 max-w-6xl">

        {/* ── Persona Filters + Section Directory Strip ── */}
        <div className="sticky top-20 z-30 bg-slate-50/95 backdrop-blur-sm -mx-4 px-4 md:-mx-8 md:px-8 py-3 border-b border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Persona pills */}
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
              {PERSONA_FILTERS.map((pf) => (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => setPersona(pf.id)}
                  className={`cursor-pointer px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                    persona === pf.id
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  {t(pf.label, lang)}
                </button>
              ))}
            </div>

            <div className="text-xs font-medium text-slate-500 shrink-0">
              {activeSectionCount} {lang === "en" ? "sections" : "खण्ड"} ·{" "}
              {filteredSections.reduce((acc, e) => acc + e.matchedQIds.length, 0)}{" "}
              {lang === "en" ? "questions" : "प्रश्न"}
            </div>
          </div>
        </div>

        {/* ── Jump Navigation Cards ── */}
        {!searchQuery && (
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <MessageCircleQuestion className="w-5 h-5 text-blue-600" />
              {lang === "en" ? "Quick Navigation" : "द्रुत नेभिगेसन"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {/* Welcome card */}
              <button
                type="button"
                onClick={() => scrollToSection("welcome-guide")}
                className="cursor-pointer text-left rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/60 p-4 shadow-xs transition-all group flex flex-col h-full"
              >
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide bg-slate-800 text-white mb-2 self-start">
                  {lang === "en" ? "Welcome" : "स्वागत"}
                </span>
                <span className="text-sm font-bold text-slate-900 group-hover:text-blue-700 mb-1">
                  {lang === "en"
                    ? "Welcome, Expo at a Glance & Key Dates"
                    : "स्वागत र मुख्य मितिहरू"}
                </span>
                <span className="text-xs text-slate-500">
                  {lang === "en" ? "5 Platforms · Targets · Dates" : "५ प्लेटफर्म · लक्ष्य · मिति"}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 mt-auto group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
              </button>

              {/* Per-section cards */}
              {FAQ_QUESTION_SECTIONS.map((section) => {
                const styles = ACCENT_STYLES[section.accent];
                return (
                  <button
                    key={section.slug}
                    type="button"
                    onClick={() => scrollToSection(section.slug)}
                    className="cursor-pointer text-left rounded-2xl border border-slate-200 bg-white hover:bg-blue-50/60 p-4 shadow-xs transition-all group flex flex-col h-full"
                  >
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide mb-2 self-start ${styles.partBadge}`}
                    >
                      {t(section.partLabel, lang)}
                    </span>
                    <span className="text-sm font-bold text-slate-900 group-hover:text-blue-700 mb-1 leading-snug">
                      {t(section.title, lang)}
                    </span>
                    <span className="text-xs text-slate-500">
                      {section.questions.length}{" "}
                      {lang === "en" ? "questions" : "प्रश्न"}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 mt-auto group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
                  </button>
                );
              })}

              {/* Glossary card */}
              <button
                type="button"
                onClick={() => scrollToSection("glossary")}
                className="cursor-pointer text-left rounded-2xl border border-slate-200 bg-white hover:border-slate-900/40 hover:bg-slate-900/5 p-4 shadow-xs transition-all group flex flex-col h-full"
              >
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide bg-slate-800 text-white mb-2 self-start">
                  A–Z
                </span>
                <span className="text-sm font-bold text-slate-900 group-hover:text-slate-700 mb-1">
                  {lang === "en"
                    ? "Glossary, Closing & Leadership"
                    : "शब्दावली र अन्तिम सन्देश"}
                </span>
                <span className="text-xs text-slate-500">
                  22 {lang === "en" ? "terms" : "शब्दार्थ"} · CIM{" "}
                  {lang === "en" ? "contacts" : "सम्पर्क"}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 mt-auto group-hover:text-slate-600 group-hover:translate-x-0.5 transition" />
              </button>
            </div>

            {/* Individual Section Pages link strip */}
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                {lang === "en" ? "Dedicated pages:" : "छुट्टै पृष्ठ:"}
              </span>
              {ALL_FAQ_PAGES.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/faq/${entry.slug}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 bg-white hover:border-blue-300 hover:text-blue-700 text-xs font-semibold text-slate-600 transition"
                >
                  {t(entry.shortTitle, lang)}
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Active filter / search notice ── */}
        {(searchQuery || persona !== "all") && (
          <div className="text-sm text-slate-600 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
            <span>
              {searchQuery && (
                <>
                  {lang === "en" ? "Showing results for" : "खोज परिणाम:"}{" "}
                  <strong className="text-slate-900">&ldquo;{searchQuery}&rdquo;</strong>
                </>
              )}
              {persona !== "all" && (
                <>
                  {searchQuery ? " · " : ""}
                  {lang === "en" ? "Filtered by:" : "फिल्टर:"}{" "}
                  <strong className="text-slate-900">
                    {t(
                      PERSONA_FILTERS.find((p) => p.id === persona)?.label ?? {
                        en: "",
                        ne: "",
                      },
                      lang
                    )}
                  </strong>
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setPersona("all");
              }}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
            >
              {lang === "en" ? "Clear all filters" : "फिल्टर हटाउनुहोस्"}
            </button>
          </div>
        )}

        {/* ── Welcome Guide ── */}
        {(persona === "all" || persona === "student" || persona === "jobseeker" || persona === "startup" || persona === "sme" || persona === "chamber" || persona === "exhibitor" || persona === "sponsor") &&
          !searchQuery && (
            <FaqWelcomeGuide
              lang={lang}
              onJumpToSection={scrollToSection}
              showDedicatedLink
            />
          )}

        {/* ── FAQ Sections ── */}
        {filteredSections.length > 0 ? (
          filteredSections.map(({ section, matchedQIds }) => {
            const matchedQs =
              searchQuery || persona !== "all"
                ? section.questions.filter((q) => matchedQIds.includes(q.id))
                : section.questions;
            return (
              <FaqSectionBlock
                key={section.slug}
                section={section}
                lang={lang}
                filteredQuestions={matchedQs}
                showDedicatedPageLink
              />
            );
          })
        ) : (
          <div className="text-center py-16 text-slate-500">
            <MessageCircleQuestion className="w-12 h-12 mx-auto mb-4 text-slate-300" />
            <p className="text-lg font-bold">
              {lang === "en" ? "No questions found." : "कुनै प्रश्न भेटिएन।"}
            </p>
            <p className="text-sm mt-1">
              {lang === "en"
                ? "Try a different keyword or clear the search."
                : "फरक शब्द खोज्नुहोस् वा फिल्टर हटाउनुहोस्।"}
            </p>
          </div>
        )}

        {/* ── Glossary + Closing ── */}
        {!searchQuery && <FaqGlossaryAndClosing lang={lang} />}
      </div>
    </div>
  );
}
