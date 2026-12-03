"use client";

import React, { useState } from "react";
import { Play, Building, Users, Calendar, ArrowUpRight } from "lucide-react";

export default function VideoShowcase2026() {
  const [isPlayingOverview, setIsPlayingOverview] = useState(false);
  const [isPlayingMascot, setIsPlayingMascot] = useState(false);

  return (
    <section className="py-16 md:py-24 border-t border-gray-100 bg-gradient-to-b from-gray-50/60 via-white to-gray-50/40 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 rounded-full bg-indigo-100/40 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* ========================================================
            1. EXPO OVERVIEW & HIGHLIGHTS VIDEO
           ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
              Expo Glimpse &amp; Highlights
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
              Experience the Energy of{" "}
              <span className="text-blue-600">Birat Expo</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
              Step into Eastern Nepal&apos;s grandest business, innovation, and
              industrial convergence. Watch how vision turns into opportunity on
              the expo ground.
            </p>
          </div>

          <a
            href="https://youtu.be/aL4GgESKJIs?si=vwO9Kp7l0csM92bX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
          >
            Watch on YouTube
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Video Player Card 1: Overview */}
        <div className="relative mx-auto max-w-5xl rounded-3xl overflow-hidden border border-gray-200/80 bg-gray-950 shadow-2xl shadow-blue-950/10">
          <div className="relative aspect-video w-full overflow-hidden">
            {isPlayingOverview ? (
              <iframe
                src="https://www.youtube.com/embed/aL4GgESKJIs?autoplay=1&rel=0&modestbranding=1"
                title="Birat Expo Overview Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <div
                className="relative w-full h-full group cursor-pointer"
                onClick={() => setIsPlayingOverview(true)}
              >
                {/* Poster / Thumbnail image with HQ fallback */}
                <img
                  src="https://img.youtube.com/vi/aL4GgESKJIs/maxresdefault.jpg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://img.youtube.com/vi/aL4GgESKJIs/hqdefault.jpg";
                  }}
                  alt="Birat Expo Overview Preview"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Cinematic gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/30 to-black/30 group-hover:via-gray-950/20 transition-all duration-300" />

                {/* Big Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />

                    <button
                      type="button"
                      aria-label="Play Birat Expo Overview Video"
                      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/40 transition-all duration-300 transform group-hover:scale-110 cursor-pointer"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                    </button>
                  </div>
                </div>

                {/* Bottom Video Badge & Info Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white pointer-events-none">
                  <div>
                    <span className="inline-block text-[11px] font-bold text-blue-300 uppercase tracking-widest bg-blue-950/70 border border-blue-800/60 px-2.5 py-1 rounded-md backdrop-blur-md mb-2">
                      Official Overview
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white drop-shadow-sm">
                      Birat Expo Experience &amp; Walkthrough
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 max-w-xl line-clamp-1 sm:line-clamp-none">
                      Chamber of Industries Morang (CIM) · Industrial &amp;
                      Innovation Showcase
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 self-start sm:self-auto">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Click to Play
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feature Highlights beneath Video 1 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="flex items-center gap-3.5 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              <Building className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                Grand Scale
              </p>
              <p className="text-sm font-bold text-gray-900">
                National &amp; Regional Expo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                Networking
              </p>
              <p className="text-sm font-bold text-gray-900">
                B2B, Investors &amp; Industry Leaders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                Mark the Date
              </p>
              <p className="text-sm font-bold text-gray-900">
                Dec 17–26, 2026 · Biratnagar
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            2. OFFICIAL MASCOT REVEAL VIDEO (MEET AASHA!)
           ======================================================== */}
        <div className="mt-16 md:mt-24 pt-16 md:pt-20 border-t border-gray-200/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
                🐬 Official Mascot Reveal
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
                Meet <span className="text-blue-600">Asha</span> · Dolphin of
                Opportunity
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Meet Asha, the official mascot of Birat Expo 2026. Inspired by
                the Gangetic River Dolphin of Koshi, she embodies hope,
                innovation, and unity across Eastern Nepal.
              </p>
            </div>

            <a
              href="https://www.youtube.com/watch?v=sLZ_NVJdfLY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
            >
              Watch on YouTube
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Video Player Card 2: Mascot Reveal */}
          <div className="relative mx-auto max-w-5xl rounded-3xl overflow-hidden border border-gray-200/80 bg-gray-950 shadow-2xl shadow-blue-950/10">
            <div className="relative aspect-video w-full overflow-hidden">
              {isPlayingMascot ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/sLZ_NVJdfLY?autoplay=1&rel=0&modestbranding=1"
                  title="🐬 MEET AASHA! | Official Mascot Reveal | Birat Expo 2026"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div
                  className="relative w-full h-full group cursor-pointer"
                  onClick={() => setIsPlayingMascot(true)}
                >
                  {/* Poster / Thumbnail image with HQ fallback */}
                  <img
                    src="https://img.youtube.com/vi/sLZ_NVJdfLY/maxresdefault.jpg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://img.youtube.com/vi/sLZ_NVJdfLY/hqdefault.jpg";
                    }}
                    alt="MEET AASHA! Official Mascot Reveal Preview"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Cinematic gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/30 to-black/30 group-hover:via-gray-950/20 transition-all duration-300" />

                  {/* Big Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />

                      <button
                        type="button"
                        aria-label="Play Meet Asha Mascot Reveal Video"
                        className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/40 transition-all duration-300 transform group-hover:scale-110 cursor-pointer"
                      >
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Video Badge & Info Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white pointer-events-none">
                    <div>
                      <span className="inline-block text-[11px] font-bold text-sky-300 uppercase tracking-widest bg-sky-950/70 border border-sky-800/60 px-2.5 py-1 rounded-md backdrop-blur-md mb-2">
                        Official Mascot
                      </span>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white drop-shadow-sm">
                        🐬 MEET AASHA! | Official Mascot Reveal
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-300 max-w-xl line-clamp-1 sm:line-clamp-none">
                        Birat Expo 2026 · The Dolphin of Opportunity · Chamber
                        of Industries Morang
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 self-start sm:self-auto">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Click to Play
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
