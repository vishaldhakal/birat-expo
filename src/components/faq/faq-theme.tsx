"use client";

import React from "react";
import { BilingualText, FaqSectionMeta, FaqTable, Language } from "@/data/faq";

export const ACCENT_STYLES: Record<
  FaqSectionMeta["accent"],
  {
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    partBadge: string;
    borderAccent: string;
    iconBg: string;
    hoverBorder: string;
    buttonBg: string;
  }
> = {
  blue: {
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    badgeBorder: "border-blue-200",
    partBadge: "bg-blue-600 text-white",
    borderAccent: "border-l-blue-600",
    iconBg: "bg-blue-100 text-blue-700",
    hoverBorder: "hover:border-blue-300",
    buttonBg: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  amber: {
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    badgeBorder: "border-amber-200",
    partBadge: "bg-amber-500 text-white",
    borderAccent: "border-l-amber-500",
    iconBg: "bg-amber-100 text-amber-800",
    hoverBorder: "hover:border-amber-300",
    buttonBg: "bg-amber-600 hover:bg-amber-700 text-white",
  },
  cyan: {
    badgeBg: "bg-cyan-50",
    badgeText: "text-cyan-800",
    badgeBorder: "border-cyan-200",
    partBadge: "bg-cyan-600 text-white",
    borderAccent: "border-l-cyan-600",
    iconBg: "bg-cyan-100 text-cyan-800",
    hoverBorder: "hover:border-cyan-300",
    buttonBg: "bg-cyan-600 hover:bg-cyan-700 text-white",
  },
  emerald: {
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    badgeBorder: "border-emerald-200",
    partBadge: "bg-emerald-600 text-white",
    borderAccent: "border-l-emerald-600",
    iconBg: "bg-emerald-100 text-emerald-800",
    hoverBorder: "hover:border-emerald-300",
    buttonBg: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  indigo: {
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-800",
    badgeBorder: "border-indigo-200",
    partBadge: "bg-indigo-600 text-white",
    borderAccent: "border-l-indigo-600",
    iconBg: "bg-indigo-100 text-indigo-800",
    hoverBorder: "hover:border-indigo-300",
    buttonBg: "bg-indigo-600 hover:bg-indigo-700 text-white",
  },
  rose: {
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-800",
    badgeBorder: "border-rose-200",
    partBadge: "bg-rose-600 text-white",
    borderAccent: "border-l-rose-600",
    iconBg: "bg-rose-100 text-rose-800",
    hoverBorder: "hover:border-rose-300",
    buttonBg: "bg-rose-600 hover:bg-rose-700 text-white",
  },
  teal: {
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-800",
    badgeBorder: "border-teal-200",
    partBadge: "bg-teal-600 text-white",
    borderAccent: "border-l-teal-600",
    iconBg: "bg-teal-100 text-teal-800",
    hoverBorder: "hover:border-teal-300",
    buttonBg: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  sky: {
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-800",
    badgeBorder: "border-sky-200",
    partBadge: "bg-sky-600 text-white",
    borderAccent: "border-l-sky-600",
    iconBg: "bg-sky-100 text-sky-800",
    hoverBorder: "hover:border-sky-300",
    buttonBg: "bg-sky-600 hover:bg-sky-700 text-white",
  },
  violet: {
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-800",
    badgeBorder: "border-violet-200",
    partBadge: "bg-violet-600 text-white",
    borderAccent: "border-l-violet-600",
    iconBg: "bg-violet-100 text-violet-800",
    hoverBorder: "hover:border-violet-300",
    buttonBg: "bg-violet-600 hover:bg-violet-700 text-white",
  },
};

export function t(text: BilingualText, lang: Language): string {
  return text[lang];
}

export const LanguageToggle: React.FC<{
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: "dark" | "light";
}> = ({ lang, onChange, variant = "dark" }) => {
  const containerClass =
    variant === "dark"
      ? "bg-white/10 border border-white/20 backdrop-blur-sm"
      : "bg-slate-100 border border-slate-200";

  const activeClass =
    variant === "dark"
      ? "bg-yellow-400 text-slate-950 shadow-sm"
      : "bg-blue-600 text-white shadow-sm";

  const inactiveClass =
    variant === "dark"
      ? "text-white/80 hover:text-white"
      : "text-slate-600 hover:text-slate-900";

  return (
    <div
      className={`inline-flex items-center p-1 rounded-xl text-xs sm:text-sm font-bold ${containerClass}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
          lang === "en" ? activeClass : inactiveClass
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => onChange("ne")}
        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
          lang === "ne" ? activeClass : inactiveClass
        }`}
      >
        नेपाली
      </button>
    </div>
  );
};

export const FaqDataTable: React.FC<{
  table: FaqTable;
  lang: Language;
}> = ({ table, lang }) => {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      {table.caption && (
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wide">
          {t(table.caption, lang)}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#0F4796] text-white">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 font-bold whitespace-nowrap first:rounded-tl-none last:rounded-tr-none"
                >
                  {t(header, lang)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {table.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={rowIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`px-3.5 py-2.5 align-top text-slate-700 leading-relaxed ${
                      cellIdx === 0 ? "font-semibold text-slate-900" : ""
                    }`}
                  >
                    {t(cell, lang)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
