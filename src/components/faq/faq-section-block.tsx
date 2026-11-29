"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  Info,
} from "lucide-react";
import { FaqQuestion, FaqSectionMeta, Language } from "@/data/faq";
import { ACCENT_STYLES, FaqDataTable, t } from "./faq-theme";

interface FaqQuestionCardProps {
  q: FaqQuestion;
  lang: Language;
  isOpen: boolean;
  onToggle: () => void;
  accent: FaqSectionMeta["accent"];
}

export const FaqQuestionCard: React.FC<FaqQuestionCardProps> = ({
  q,
  lang,
  isOpen,
  onToggle,
  accent,
}) => {
  const styles = ACCENT_STYLES[accent];
  const prefix = lang === "en" ? `Q ${q.id}` : `प्र. ${q.id}`;

  return (
    <div
      id={`q-${q.id}`}
      className={`rounded-lg border bg-white transition-all duration-200 overflow-hidden scroll-mt-28 ${
        isOpen
          ? "border-slate-300 shadow-none"
          : `border-slate-200 shadow-xs ${styles.hoverBorder}`
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`answer-${q.id}`}
        id={`question-${q.id}`}
        className="w-full px-4 sm:px-6 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
      >
        <div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:gap-3">
          <span
            className={`shrink-0 mt-0.5 inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide ${styles.partBadge}`}
          >
            {prefix}
          </span>
          <span className="text-sm sm:text-base md:text-lg font-bold text-slate-900 leading-snug">
            {t(q.question, lang)}
          </span>
        </div>
        <ChevronRight
          className={`w-5 h-5 text-blue-600 shrink-0 mt-1 transition-transform duration-200 ${
            isOpen ? "rotate-90 text-blue-700" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div id={`answer-${q.id}`} role="region" aria-labelledby={`question-${q.id}`} className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-100 text-slate-700 text-sm sm:text-base leading-relaxed space-y-3 bg-white">
          {q.answer.paragraphs?.map((p, idx) => (
            <p key={idx}>{t(p, lang)}</p>
          ))}

          {q.answer.bullets && (
            <ul className="space-y-1.5 pl-1">
              {q.answer.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                  <span>{t(b, lang)}</span>
                </li>
              ))}
            </ul>
          )}

          {q.answer.orderedList && (
            <ol className="space-y-1.5 pl-1">
              {q.answer.orderedList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ol>
          )}

          {q.answer.tables?.map((tbl, idx) => (
            <FaqDataTable key={idx} table={tbl} lang={lang} />
          ))}

          {q.answer.note && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 flex items-start gap-3">
              <Info className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-950 leading-relaxed">
                <span className="font-semibold uppercase tracking-wider mr-1.5">
                  {lang === "en" ? "Note:" : "नोट:"}
                </span>
                {t(q.answer.note, lang)}
              </div>
            </div>
          )}

          {q.answer.afterParagraphs?.map((p, idx) => (
            <p key={idx}>{t(p, lang)}</p>
          ))}

          {q.answer.link && (
            <div className="pt-1">
              <Link
                href={q.answer.link.href}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition ${styles.buttonBg}`}
              >
                {t(q.answer.link.label, lang)}
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface FaqSectionBlockProps {
  section: FaqSectionMeta;
  lang: Language;
  defaultOpenAll?: boolean;
  showDedicatedPageLink?: boolean;
  filteredQuestions?: FaqQuestion[];
  topicsHref?: string;
}

export const FaqSectionBlock: React.FC<FaqSectionBlockProps> = ({
  section,
  lang,
  defaultOpenAll = false,
  showDedicatedPageLink = false,
  filteredQuestions,
  topicsHref = "#faq-topics",
}) => {
  const questions = filteredQuestions ?? section.questions;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    section.questions.forEach((q, idx) => {
      initial[q.id] = defaultOpenAll || idx === 0;
    });
    return initial;
  });

  const styles = ACCENT_STYLES[section.accent];
  const allOpen = questions.every((q) => openIds[q.id]);

  const toggleAll = () => {
    const nextState = !allOpen;
    const updated: Record<string, boolean> = { ...openIds };
    questions.forEach((q) => {
      updated[q.id] = nextState;
    });
    setOpenIds(updated);
  };

  const toggleOne = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (questions.length === 0) return null;

  return (
    <section
      id={`section-${section.slug}`}
      className="scroll-mt-24 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs"
    >
      {/* Section Header */}
      <div
        className="faq-chapter-hero p-5 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="min-w-0 space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${styles.partBadge}`}
              >
                {t(section.partLabel, lang)}
              </span>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${styles.badgeBg} ${styles.badgeText} ${styles.badgeBorder}`}
              >
                {t(section.audience, lang)}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {questions.length}{" "}
                {lang === "en"
                  ? questions.length === 1
                    ? "Question"
                    : "Questions"
                  : "प्रश्न"}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
              {t(section.title, lang)}
            </h2>

            <p className="faq-chapter-description text-sm sm:text-base leading-relaxed max-w-3xl">
              {t(section.subtitle, lang)}
            </p>

            {/* Quick actions row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={toggleAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition cursor-pointer"
              >
                {allOpen ? (
                  <>
                    <ChevronsDownUp className="w-3.5 h-3.5" />
                    {lang === "en" ? "Collapse All" : "सबै बन्द गर्नुहोस्"}
                  </>
                ) : (
                  <>
                    <ChevronsUpDown className="w-3.5 h-3.5" />
                    {lang === "en" ? "Expand All" : "सबै खोल्नुहोस्"}
                  </>
                )}
              </button>

              {!section.relatedPage && <a href={`#q-${questions[0].id}`} className="faq-cta faq-cta-primary">{lang === "en" ? "Read the answers" : "उत्तरहरू पढ्नुहोस्"}<ChevronRight size={16} aria-hidden="true" /></a>}
              {section.relatedPage && (
                <Link
                  href={section.relatedPage.href}
                  className="faq-cta faq-cta-primary"
                >
                  {t(section.relatedPage.label, lang)}
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              )}

              {showDedicatedPageLink && (
                <Link
                  href={`/faq/${section.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition"
                >
                  {lang === "en" ? "View topic" : "छुट्टै खण्ड पृष्ठ"}
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          <figure className={`faq-chapter-art ${section.previewImage && section.previewImage.fit !== "contain" ? "faq-chapter-photo" : ""}`}>
            <Image src={section.previewImage?.src ?? "/biratmascot.png"} alt={section.previewImage ? t(section.previewImage.alt, lang) : ""} width={420} height={280} sizes="(max-width: 1023px) 280px, 320px" className="faq-chapter-image" />
            <figcaption>{lang === "en" ? `CHAPTER ${section.partNumber.padStart(2, "0")}` : `भाग ${Number(section.partNumber).toLocaleString("ne-NP")}`}<span>{t(section.audience, lang)}</span></figcaption>
          </figure>
        </div>
      </div>

      <div className="px-4 pt-3 sm:px-8">
        <a href={topicsHref} className="inline-flex min-h-11 items-center text-xs font-medium text-blue-700 hover:underline">{lang === "en" ? "Back to topics" : "विषय सूचीमा फर्कनुहोस्"}</a>
      </div>
      {/* Question index chips + Accordions */}
      <div className="p-4 sm:p-6 md:p-8 space-y-3">
        {questions.map((q) => (
          <FaqQuestionCard
            key={q.id}
            q={q}
            lang={lang}
            isOpen={!!openIds[q.id]}
            onToggle={() => toggleOne(q.id)}
            accent={section.accent}
          />
        ))}
      </div>
    </section>
  );
};
