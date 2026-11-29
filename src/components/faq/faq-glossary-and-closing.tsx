"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, Megaphone, Phone, Users } from "lucide-react";
import {
  CLOSING_MESSAGE,
  GLOSSARY_ITEMS,
  LEADERSHIP_CONTACTS,
  Language,
} from "@/data/faq";
import { t } from "./faq-theme";

interface FaqGlossaryAndClosingProps {
  lang: Language;
}

export const FaqGlossaryAndClosing: React.FC<FaqGlossaryAndClosingProps> = ({ lang }) => {
  const [glossaryExpanded, setGlossaryExpanded] = useState(false);
  const displayedGlossary = glossaryExpanded ? GLOSSARY_ITEMS : GLOSSARY_ITEMS.slice(0, 8);

  return (
    <div id="section-glossary" className="scroll-mt-24 space-y-6">
      {/* Glossary */}
      <section className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-5 sm:px-8 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-slate-300" />
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              A–Z {lang === "en" ? "Glossary" : "शब्दावली"}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              {lang === "en"
                ? "Abbreviations & Key Terms"
                : "संक्षिप्त रूप र मुख्य शब्दहरू"}
            </h2>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayedGlossary.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 hover:border-slate-300 hover:bg-white transition"
              >
                <span className="inline-block font-black text-blue-700 text-sm mb-1">
                  {item.term}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(item.meaning, lang)}
                </p>
              </div>
            ))}
          </div>

          {!glossaryExpanded && GLOSSARY_ITEMS.length > 8 && (
            <button
              type="button"
              onClick={() => setGlossaryExpanded(true)}
              className="mt-4 text-sm font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              {lang === "en"
                ? `Show all ${GLOSSARY_ITEMS.length} terms ↓`
                : `सबै ${GLOSSARY_ITEMS.length} शब्द देखाउनुहोस् ↓`}
            </button>
          )}
        </div>
      </section>

      {/* Leadership Contacts */}
      <section className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="bg-[#0F4796] px-6 py-5 sm:px-8 flex items-center gap-3">
          <Users className="w-6 h-6 text-blue-200" />
          <div>
            <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
              {lang === "en" ? "CIM Leadership" : "CIM नेतृत्व"}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              {lang === "en" ? "Organizer Leadership Contacts" : "आयोजक नेतृत्व सम्पर्क"}
            </h2>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LEADERSHIP_CONTACTS.map((contact) => (
              <div
                key={contact.phone}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col items-center text-center gap-3 hover:border-blue-200 hover:bg-blue-50/40 transition"
              >
                {contact.image && (
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-200 bg-slate-200 shadow-sm">
                    <img
                      src={contact.image}
                      alt={t(contact.name, lang)}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
                <div>
                  <div className="font-extrabold text-sm text-slate-900">
                    {t(contact.name, lang)}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {t(contact.role, lang)}
                  </div>
                </div>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {contact.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F4796] via-[#1a5bbf] to-[#0F4796] text-white relative">
        <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-yellow-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 p-8 sm:p-12 text-center space-y-5">
          <Megaphone className="w-10 h-10 text-yellow-300 mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t(CLOSING_MESSAGE.title, lang)}
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            {t(CLOSING_MESSAGE.body, lang)}
          </p>
          <p className="text-xs font-bold text-yellow-300 uppercase tracking-widest">
            {CLOSING_MESSAGE.pillars}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-2">
            <Link
              href="/book-stalls"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-white/90 text-slate-950 font-bold text-sm shadow-lg transition"
            >
              {lang === "en" ? "Book Your Stall" : "स्टल बुकिङ"}
            </Link>
            <Link
              href="/sponsorship"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 backdrop-blur-sm font-bold text-sm transition"
            >
              {lang === "en" ? "Become a Partner" : "साझेदार बन्नुहोस्"}
            </Link>
            <a
              href="https://biratexpo.cim.org.np"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 backdrop-blur-sm font-bold text-sm transition"
            >
              {lang === "en" ? "Official Website" : "वेबसाइट"}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
