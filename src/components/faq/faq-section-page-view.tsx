"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ALL_FAQ_PAGES, FAQ_QUESTION_SECTIONS, Language } from "@/data/faq";
import { t } from "./faq-theme";
import { FaqHero } from "./faq-hero";
import { FaqSectionBlock } from "./faq-section-block";
import { FaqGlossaryAndClosing } from "./faq-glossary-and-closing";
import { FaqWelcomeGuide } from "./faq-welcome-guide";

export function FaqSectionPageView({ slug }: { slug: string }) {
  const [lang, setLang] = useState<Language>("ne");
  const index = ALL_FAQ_PAGES.findIndex(page => page.slug === slug);
  const page = ALL_FAQ_PAGES[index];
  const section = FAQ_QUESTION_SECTIONS.find(item => item.slug === slug);
  if (!page) return null;
  const previous = ALL_FAQ_PAGES[index - 1];
  const next = ALL_FAQ_PAGES[index + 1];

  return <div lang={lang} className="min-h-screen bg-white">
    <FaqHero lang={lang} onLangChange={setLang} showSearch={false} sectionTitle={page.title} sectionSubtitle={section?.subtitle ?? page.description} />
    <div id="faq-reading" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-8 md:px-8">
      <Link href="/faq" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"><ChevronLeft aria-hidden="true" className="h-4 w-4" />{lang === "en" ? "All FAQ topics" : "सबै प्रश्नोत्तर विषय"}</Link>
      <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label={lang === "en" ? "FAQ topics" : "प्रश्नोत्तर विषय"} className="lg:sticky lg:top-28">
          <details className="rounded-lg border border-slate-200 p-3 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium">{lang === "en" ? "Browse other topics" : "अन्य विषय हेर्नुहोस्"}</summary>
            <div className="mt-3 space-y-1">{ALL_FAQ_PAGES.map(entry => <Link key={entry.slug} href={`/faq/${entry.slug}`} aria-current={entry.slug === slug ? "page" : undefined} className={`block rounded-md px-3 py-2 text-sm ${entry.slug === slug ? "bg-blue-50 font-semibold text-blue-800" : "text-slate-600 hover:bg-slate-50"}`}>{t(entry.shortTitle, lang)}</Link>)}</div>
          </details>
          <div className="hidden lg:block">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">{lang === "en" ? "In this guide" : "यस निर्देशिकामा"}</p>
            <div className="space-y-1">{ALL_FAQ_PAGES.map(entry => <Link key={entry.slug} href={`/faq/${entry.slug}`} aria-current={entry.slug === slug ? "page" : undefined} className={`flex items-start gap-2 rounded-md px-3 py-2.5 text-sm leading-relaxed ${entry.slug === slug ? "bg-blue-50 font-semibold text-blue-800" : "text-slate-600 hover:bg-slate-50"}`}><span className="min-w-5 text-xs tabular-nums text-slate-400">{entry.partNumber}</span>{t(entry.shortTitle, lang)}</Link>)}</div>
          </div>
        </nav>
        <div className="min-w-0 space-y-8">
          {slug === "welcome-guide" && <FaqWelcomeGuide lang={lang} showDedicatedLink={false} />}
          {slug === "glossary" && <FaqGlossaryAndClosing lang={lang} />}
          {section && <FaqSectionBlock key={slug} section={section} lang={lang} showDedicatedPageLink={false} topicsHref="/faq#faq-topics" />}
          <nav aria-label={lang === "en" ? "Previous and next topic" : "अघिल्लो र अर्को विषय"} className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
            {previous ? <Link href={`/faq/${previous.slug}`} className="flex min-w-0 items-center gap-3 rounded-lg p-3 text-sm hover:bg-slate-50"><ChevronLeft aria-hidden="true" className="h-4 w-4 shrink-0" /><span><span className="mb-1 block text-xs text-slate-500">{lang === "en" ? "Previous topic" : "अघिल्लो विषय"}</span>{t(previous.shortTitle, lang)}</span></Link> : <span />}
            {next && <Link href={`/faq/${next.slug}`} className="flex min-w-0 items-center justify-end gap-3 rounded-lg p-3 text-right text-sm hover:bg-slate-50"><span><span className="mb-1 block text-xs text-slate-500">{lang === "en" ? "Next topic" : "अर्को विषय"}</span>{t(next.shortTitle, lang)}</span><ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>}
          </nav>
        </div>
      </div>
    </div>
  </div>;
}
