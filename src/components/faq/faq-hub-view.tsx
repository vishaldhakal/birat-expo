"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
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
import { t } from "@/components/faq/faq-theme";
import { FaqHero } from "@/components/faq/faq-hero";
import { FaqSectionBlock } from "@/components/faq/faq-section-block";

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
              ...(qitem.answer.orderedList?.flatMap((item) => [item.en, item.ne]) ?? []),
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

  const hasFilters = searchQuery.trim().length > 0 || persona !== "all";
  const visiblePages = ALL_FAQ_PAGES.filter(entry => persona === "all" || filteredSections.some(({section}) => section.slug === entry.slug));

  return (
    <div lang={lang} className="min-h-screen bg-white">
      <FaqHero lang={lang} onLangChange={setLang} searchQuery={searchQuery} onSearchChange={setSearchQuery} totalQuestions={totalQ} />
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{searchQuery.trim() ? (lang === "en" ? "Search results" : "खोज परिणाम") : (lang === "en" ? "Browse by topic" : "विषयअनुसार हेर्नुहोस्")}</h2>
            <p aria-live="polite" className="mt-2 text-sm text-slate-500">{searchQuery.trim() ? `${filteredSections.reduce((count, entry) => count + entry.matchedQIds.length, 0)} ${lang === "en" ? "matching questions" : "मिल्दो प्रश्न"}` : (lang === "en" ? "Follow the guide, one topic at a time." : "एक पटकमा एउटा विषय पढ्नुहोस्।")}</p>
          </div>
          <label className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            {lang === "en" ? "Information for" : "जानकारी कसका लागि"}
            <select value={persona} onChange={event => setPersona(event.target.value as PersonaFilter)} className="max-w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900">
              {PERSONA_FILTERS.map(filter => <option key={filter.id} value={filter.id}>{t(filter.label, lang)}</option>)}
            </select>
          </label>
        </div>
        {hasFilters && <button type="button" onClick={() => { setSearchQuery(""); setPersona("all"); }} className="mb-6 text-sm font-medium text-slate-600 underline underline-offset-4">{lang === "en" ? "Clear filters" : "फिल्टर हटाउनुहोस्"}</button>}
        {!searchQuery.trim() ? <nav aria-label={lang === "en" ? "FAQ topics" : "प्रश्नोत्तर विषय"} className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {visiblePages.map(entry => <Link key={entry.slug} href={`/faq/${entry.slug}`} className="group flex min-w-0 items-center gap-4 border-t border-slate-200 py-6 hover:bg-blue-50/50">
            <span className="w-8 shrink-0 self-start pt-1 text-xs tabular-nums text-blue-600">{entry.partNumber.padStart(2, "0")}</span>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold leading-relaxed text-slate-900">{t(entry.shortTitle, lang)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{t(entry.description, lang)}</p>
              {entry.questionCount !== undefined && <p className="mt-2 text-xs text-slate-500">{entry.questionCount} {lang === "en" ? "questions" : "प्रश्न"}</p>}
            </div>
            <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-500 group-hover:text-blue-700" />
          </Link>)}
        </nav> : <div className="space-y-8">
          {filteredSections.map(({section, matchedQIds}) => <FaqSectionBlock key={section.slug} section={section} lang={lang} filteredQuestions={section.questions.filter(question => matchedQIds.includes(question.id))} showDedicatedPageLink />)}
          {filteredSections.length === 0 && <div className="rounded-lg border border-slate-200 px-6 py-12 text-center"><h3 className="font-semibold">{lang === "en" ? "No questions found" : "कुनै प्रश्न भेटिएन"}</h3><p className="mt-2 text-sm text-slate-500">{lang === "en" ? "Try another keyword or clear your filters." : "फरक शब्द खोज्नुहोस् वा फिल्टर हटाउनुहोस्।"}</p></div>}
        </div>}
      </div>
    </div>
  );
}
