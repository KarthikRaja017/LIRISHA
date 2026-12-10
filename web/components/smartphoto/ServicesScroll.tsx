"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { normalizeFaIcon } from "@/lib/icons";
import { getPageContent } from "@/lib/api/content";

export interface ServiceCardItem {
  id?: string | number;
  title: string;
  link: string;
  image: string;
  alt?: string;
  tagline?: string;
  subServices?: string[];
  iconClass?: string;
}

export interface ServicesScrollData {
  headingLine1?: string;
  headingLine2?: string;
  items?: ServiceCardItem[];
}

interface ServicesScrollProps {
  initialData?: ServicesScrollData;
}

const DEFAULT_FALLBACK_IMG = "/Portfolio/Real Estate/HDR Blending/07-Front Facade_1.jpg";

export const ServicesScroll: React.FC<ServicesScrollProps> = ({ initialData }) => {
  const [cards, setCards] = useState<ServiceCardItem[]>(() => {
    return initialData?.items && Array.isArray(initialData.items) ? initialData.items : [];
  });
  const [heading1, setHeading1] = useState<string>(
    initialData?.headingLine1 || "Our Professional"
  );
  const [heading2, setHeading2] = useState<string>(
    initialData?.headingLine2 || "Image Editing Services"
  );
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Synchronize strictly from backend home page services_showcase data
  useEffect(() => {
    let isMounted = true;
    const syncFromBackend = () => {
      getPageContent("home")
        .then((pageData) => {
          if (!isMounted || !pageData) return;
          const showcase = pageData.sections?.find(
            (s: any) => s.type === "services_showcase"
          );
          if (showcase) {
            if (Array.isArray(showcase.items)) {
              setCards(showcase.items);
            }
            if (showcase.headingLine1) setHeading1(showcase.headingLine1);
            if (showcase.headingLine2) setHeading2(showcase.headingLine2);
          }
        })
        .catch(() => {});
    };

    if (!initialData?.items) {
      syncFromBackend();
    }

    const handleCmsUpdate = (e: any) => {
      if (!e.detail || e.detail.type === "pages" || e.detail.scope === "pages") {
        syncFromBackend();
      }
    };

    window.addEventListener("lirisha_cms_update", handleCmsUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("lirisha_cms_update", handleCmsUpdate);
    };
  }, [initialData]);

  if (cards.length === 0) return null;

  const visibleCards =
    selectedFilter === "all"
      ? cards
      : cards.filter((c, idx) => String(c.id || idx) === selectedFilter);

  const isFourGrid = visibleCards.length === 4;
  const hasFeaturedLead = visibleCards.length > 4 && visibleCards.length % 3 === 1;

  // Pointer-tracking spotlight effect per card (hardware-friendly local radial highlight)
  const handleCardPointerMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const spotlightEl = e.currentTarget.querySelector<HTMLElement>("[data-spotlight]");
    if (!spotlightEl) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightEl.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(216, 180, 254, 0.24), transparent 65%)`;
  };

  const handleCardPointerLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const spotlightEl = e.currentTarget.querySelector<HTMLElement>("[data-spotlight]");
    if (spotlightEl) {
      spotlightEl.style.background = "transparent";
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8FB] border-y border-[#E5DCE8]/80 relative overflow-hidden">
      {/* Subtle Architectural Ambient Glows */}
      <div className="absolute -top-24 right-0 w-[440px] h-[440px] bg-[#331638]/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-0 w-[420px] h-[420px] bg-[#6B3278]/[0.05] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 reveal-header">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#331638] bg-[#F3E8F6] border border-[#DFC7E5] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#331638]" />
              <span>Specialized Service Lines</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1B0B1E] tracking-tight leading-[1.15]">
              {heading1}{" "}
              <span className="bg-gradient-to-r from-[#331638] via-[#6B3278] to-[#9333EA] bg-clip-text text-transparent">
                {heading2}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5C4D61] mt-3 max-w-xl leading-relaxed">
              Precision post-production tailored to your studio standards. Select any specialty below to explore sample deliverables, specifications, and turnaround options.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#331638] hover:bg-[#4A2052] shadow-lg shadow-[#331638]/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>All Services Hub</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
        </div>

        {/* Interactive Quick-Filter Bar */}
        {cards.length > 2 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedFilter("all")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 shrink-0 active:scale-[0.97] ${
                selectedFilter === "all"
                  ? "bg-[#331638] text-white shadow-md shadow-[#331638]/25"
                  : "bg-white text-[#5C4D61] hover:text-[#331638] border border-[#E2DAE6] hover:border-[#331638]/40"
              }`}
            >
              <i className="fa-solid fa-grip text-[11px]" />
              <span>All Specialties ({cards.length})</span>
            </button>

            {cards.map((c, idx) => {
              const keyId = String(c.id || idx);
              const isSelected = selectedFilter === keyId;
              const shortTitle = c.title
                .replace(/ Services| Image Editing| Photo Post Processing/gi, "")
                .trim();

              return (
                <button
                  key={keyId}
                  type="button"
                  onClick={() => setSelectedFilter(isSelected ? "all" : keyId)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 active:scale-[0.97] ${
                    isSelected
                      ? "bg-[#331638] text-white shadow-md shadow-[#331638]/25"
                      : "bg-white text-[#5C4D61] hover:text-[#331638] border border-[#E2DAE6] hover:border-[#331638]/40"
                  }`}
                >
                  <i className={`${normalizeFaIcon(c.iconClass, "fa-solid fa-wand-magic-sparkles")} text-[11px]`} />
                  <span>{shortTitle}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Editorial Visual Bento Grid (Zero Scroll-Jacking, Responsive Spotlight Cards) */}
        <div
          className={`grid gap-6 lg:gap-7 reveal-group ${
            visibleCards.length === 1
              ? "grid-cols-1 max-w-4xl mx-auto"
              : isFourGrid
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleCards.map((card, idx) => {
            const cleanLink = card.link ? card.link.replace(/\.php$/, "") : "/services";
            const originalIndex = cards.findIndex((c) => c === card);
            const displayIndex = String((originalIndex >= 0 ? originalIndex : idx) + 1).padStart(2, "0");
            const isFeatured = (hasFeaturedLead && idx === 0) || visibleCards.length === 1;
            const subList = card.subServices || [];

            return (
              <Link
                key={card.id || idx}
                href={cleanLink}
                onMouseMove={handleCardPointerMove}
                onMouseLeave={handleCardPointerLeave}
                title={`Explore ${card.title}`}
                className={`group industrial-card relative overflow-hidden rounded-[26px] bg-[#160819] border border-[#331638]/20 hover:border-[#D8B4FE]/60 shadow-[0_14px_38px_-14px_rgba(51,22,56,0.28)] hover:shadow-[0_28px_60px_-14px_rgba(51,22,56,0.45)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5 active:scale-[0.99] flex flex-col justify-between ${
                  isFeatured
                    ? "lg:col-span-2 min-h-[380px] sm:min-h-[420px]"
                    : "min-h-[390px] sm:min-h-[420px]"
                }`}
              >
                {/* Full-Bleed Background Media */}
                <img
                  src={card.image || DEFAULT_FALLBACK_IMG}
                  alt={card.alt || card.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== DEFAULT_FALLBACK_IMG && !target.src.endsWith(DEFAULT_FALLBACK_IMG)) {
                      target.src = DEFAULT_FALLBACK_IMG;
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                />

                {/* Layered Plum-Obsidian Atmospheric Scrim for Razor-Sharp Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#130616] via-[#1E0A22]/75 to-[#160819]/30 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#331638]/40 via-transparent to-[#160819]/80 pointer-events-none" />

                {/* Interactive Cursor-Tracking Spotlight Layer */}
                <div
                  data-spotlight
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />

                {/* Top Floating Bar */}
                <div className="relative z-10 p-6 sm:p-7 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-sm">
                    <span className="w-6 h-6 rounded-lg bg-[#331638] border border-white/25 flex items-center justify-center text-[11px] text-[#E9D5FF]">
                      <i className={`${normalizeFaIcon(card.iconClass, "fa-solid fa-camera")} text-[#E9D5FF]`} />
                    </span>
                    <span className="tracking-wider font-mono text-[11px] text-[#E9D5FF]">
                      {displayIndex}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {subList.length > 0 && (
                      <span className="font-mono px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/90">
                        {subList.length} Specs
                      </span>
                    )}
                    <span className="industrial-icon-socket-light w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-[#FFFFFF] group-hover:bg-white group-hover:border-white group-hover:text-[#331638] flex items-center justify-center transition-all duration-300">
                      <i className="fa-solid fa-arrow-right text-xs -rotate-45 group-hover:rotate-0 text-[#FFFFFF] group-hover:text-[#331638] transition-all duration-300" />
                    </span>
                  </div>
                </div>

                {/* Bottom Glassmorphic Content Dock */}
                <div className="relative z-10 p-6 sm:p-7 pt-10 mt-auto">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug mb-2 group-hover:text-[#F3E8FF] transition-colors">
                    {card.title}
                  </h3>

                  {card.tagline && (
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2 mb-4 max-w-xl">
                      {card.tagline}
                    </p>
                  )}

                  {/* Specialty Micro-Chips */}
                  {subList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {subList.slice(0, isFeatured ? 5 : 3).map((subName, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/90 bg-white/10 group-hover:bg-white/15 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg transition-colors"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#D8B4FE]" />
                          <span>{subName}</span>
                        </span>
                      ))}
                      {subList.length > (isFeatured ? 5 : 3) && (
                        <span className="inline-flex items-center text-[11px] font-semibold text-[#E9D5FF] bg-[#331638]/80 border border-[#D8B4FE]/30 px-2.5 py-1 rounded-lg">
                          +{subList.length - (isFeatured ? 5 : 3)} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Footer Row */}
                  <div className="pt-3.5 border-t border-white/15 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E9D5FF] group-hover:text-white transition-colors inline-flex items-center gap-2">
                      <span>Explore Service</span>
                      <i className="fa-solid fa-arrow-right text-[10px] transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                    <span className="text-[11px] font-semibold text-white/70 group-hover:text-white/95 transition-colors">
                      12–24h Turnaround
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesScroll;
