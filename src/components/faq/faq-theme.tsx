"use client";

import React from "react";
import { BilingualText, FaqSectionMeta, FaqTable, Language } from "@/data/faq";

const neutralStyle = {
  badgeBg: "bg-slate-50", badgeText: "text-slate-600", badgeBorder: "border-slate-200",
  partBadge: "bg-blue-50 text-blue-700", borderAccent: "border-l-slate-200",
  iconBg: "bg-slate-100 text-slate-600", hoverBorder: "hover:border-slate-400",
  buttonBg: "bg-blue-50 hover:bg-blue-100 text-blue-700",
};
export const ACCENT_STYLES: Record<FaqSectionMeta["accent"], typeof neutralStyle> = {
  blue: neutralStyle, amber: neutralStyle, cyan: neutralStyle, emerald: neutralStyle,
  indigo: neutralStyle, rose: neutralStyle, teal: neutralStyle, sky: neutralStyle, violet: neutralStyle,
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
      ? "bg-white text-slate-900"
      : "bg-blue-700 text-white shadow-sm";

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
        aria-pressed={lang === "en"}
        onClick={() => onChange("en")}
        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
          lang === "en" ? activeClass : inactiveClass
        }`}
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={lang === "ne"}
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
      <div className="max-w-full overflow-x-auto" tabIndex={0} role="region" aria-label={table.caption ? t(table.caption, lang) : lang === "en" ? "Scrollable information table" : "जानकारी तालिका"}>
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-900">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  scope="col"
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
