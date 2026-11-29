"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { BilingualText, Language } from "@/data/faq";
import { LanguageToggle, t } from "./faq-theme";

interface FaqHeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  sectionTitle?: BilingualText;
}

export function FaqHero({ lang, onLangChange, sectionTitle }: FaqHeroProps) {
  return <header className="faq-hero">
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="faq-eyebrow">{lang === "en" ? "BIRAT EXPO 2026" : "बिराट एक्स्पो २०२६"}</p>
        <LanguageToggle lang={lang} onChange={onLangChange} variant="light" />
      </div>
      <div className="faq-cover-grid">
        <div className="min-w-0">
          <h1 className="max-w-3xl text-4xl font-bold leading-snug tracking-tight md:text-5xl">{sectionTitle ? t(sectionTitle, lang) : lang === "en" ? "Frequently asked questions" : "प्रश्नोत्तर पुस्तिका"}</h1>
          <p className="faq-hero-slogan">{lang === "en" ? "Connecting opportunities, creating impact." : "आशा, आशासँगै अवसर !!"}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={sectionTitle ? "#faq-reading" : "#faq-topics"} className="faq-cta faq-cta-primary">{lang === "en" ? "Read FAQs" : "प्रश्नोत्तर पढ्नुहोस्"}<ArrowDown size={16} aria-hidden="true" /></a>
            <a href="/FAQ%20final.pdf" download className="faq-cta faq-cta-outline"><Download size={16} aria-hidden="true" />{lang === "en" ? "Download PDF" : "PDF डाउनलोड"}</a>
          </div>
        </div>
        <div className="faq-cover-art">
          <Image src="/biratmascot.png" alt={lang === "en" ? "Birat Expo dolphin mascot welcomes you" : "तपाईँलाई स्वागत गर्दै बिराट एक्स्पोको डल्फिन मस्कट"} width={516} height={484} priority className="faq-cover-mascot" sizes="(max-width: 767px) 220px, 300px" />
        </div>
      </div>
    </div>
  </header>;
}
