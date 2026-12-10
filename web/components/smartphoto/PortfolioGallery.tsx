"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { GalleryTab, PageContent } from "@/types/content";
import { getGalleryTabs, getPageContent } from "@/lib/api/content";
import { ImageComparisonSlider } from "./ImageComparisonSlider";
import { BrandLoader } from "@/components/ui/BrandLoader";
import { PageCTA } from "./PageCTA";
import { normalizeFaIcon } from "@/lib/icons";

interface PortfolioGalleryProps {
  initialTabs?: GalleryTab[];
  initialPage?: PageContent | null;
}

const DEFAULT_TAB_ICONS: Record<string, string> = {
  "real estate": "fa-solid fa-house-chimney",
  "clipping": "fa-solid fa-scissors",
  "portrait": "fa-solid fa-user-check",
  "fashion": "fa-solid fa-shirt",
  "wedding": "fa-solid fa-camera-retro",
  "jewelery": "fa-solid fa-gem",
  "jewelry": "fa-solid fa-gem",
  "product": "fa-solid fa-cart-shopping",
  "e-commerce": "fa-solid fa-cart-shopping",
  "ecommerce": "fa-solid fa-cart-shopping",
};

function resolveTabIcon(tab: GalleryTab, customIcons: Record<string, string>): string {
  if (customIcons[tab.id]) return customIcons[tab.id];
  const lower = (tab.name || "").toLowerCase();
  for (const key of Object.keys(DEFAULT_TAB_ICONS)) {
    if (lower.includes(key)) return DEFAULT_TAB_ICONS[key];
  }
  return "fa-solid fa-images";
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  initialTabs,
  initialPage,
}) => {
  const [tabs, setTabs] = useState<GalleryTab[]>(initialTabs || []);
  const [pageData, setPageData] = useState<PageContent | null>(initialPage || null);
  const [loading, setLoading] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>(
    initialTabs && initialTabs.length > 0 ? initialTabs[0].id : "tab-sm1"
  );

  useEffect(() => {
    let isMounted = true;

    const fetchPage = () => {
      getPageContent("sample-images")
        .then((data) => {
          if (isMounted && data) setPageData(data);
        })
        .catch(() => {});
    };

    const fetchTabs = () => {
      getGalleryTabs()
        .then(async (data) => {
          if (isMounted && data && data.length > 0) {
            setTabs(data);
            setActiveTabId((prev) =>
              prev && data.some((t) => t.id === prev) ? prev : data[0].id
            );
          } else {
            try {
              const res = await fetch("/sample_gallery_clean.json");
              if (res.ok) {
                const sampleTabs = await res.json();
                if (isMounted && sampleTabs && sampleTabs.length > 0) {
                  setTabs(sampleTabs);
                  setActiveTabId(sampleTabs[0].id);
                }
              }
            } catch (err) {
              console.warn("Could not load sample_gallery_clean.json:", err);
            }
          }
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    };

    if (!initialPage) {
      fetchPage();
    }

    if (!initialTabs || initialTabs.length === 0) {
      setLoading(true);
      fetchTabs();
    }

    const handleCmsUpdate = (e: any) => {
      if (!e.detail || e.detail.type === "pages") {
        fetchPage();
      }
      if (!e.detail || e.detail.type === "gallery") {
        fetchTabs();
      }
    };
    window.addEventListener("lirisha_cms_update", handleCmsUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener("lirisha_cms_update", handleCmsUpdate);
    };
  }, [initialTabs, initialPage]);

  const activeTab =
    tabs.find((t) => t.id === activeTabId) ||
    tabs[0] || { id: "default", name: "Gallery", items: [] };

  const totalComparisons = tabs.reduce((sum, t) => sum + (t.items?.length || 0), 0);

  // Extract dynamic hero, summary stats, gallery UI labels, tab icons/descriptions & CTA from sample-images page record
  const heroBadge = pageData?.hero?.badge || "Retouching Portfolio & Deliverables";
  const heroIcon = pageData?.hero?.icon || "fa-solid fa-images";
  const heroTitle = pageData?.hero?.title || "Sample Image Gallery";
  const heroSubtitle =
    pageData?.hero?.tagline ||
    "Explore side-by-side interactive before-and-after comparisons across our professional post-production specialties.";
  const breadcrumbHomeLabel = pageData?.hero?.breadcrumbHomeLabel || "Home";
  const breadcrumbCurrentLabel =
    pageData?.hero?.breadcrumbCurrentLabel || "Sample Images & Portfolio";

  const summaryStatsSec = pageData?.sections?.find((s: any) => s.type === "summary_stats");
  const showSummaryStats = summaryStatsSec?.visible !== false;
  const stat1Value = summaryStatsSec?.stat1Value?.trim()
    ? summaryStatsSec.stat1Value
    : String(tabs.length || 9);
  const stat1Label = summaryStatsSec?.stat1Label || "Specialties";
  const stat2Value = summaryStatsSec?.stat2Value?.trim()
    ? summaryStatsSec.stat2Value
    : String(totalComparisons || "30+");
  const stat2Label = summaryStatsSec?.stat2Label || "Comparisons";
  const stat3Value = summaryStatsSec?.stat3Value || "12–24h";
  const stat3Label = summaryStatsSec?.stat3Label || "Turnaround";

  const tabIconsSection = pageData?.sections?.find((s: any) => s.type === "tab_icons");
  const customTabIcons: Record<string, string> = tabIconsSection?.icons || {};

  const tabDescriptionsSection = pageData?.sections?.find(
    (s: any) => s.type === "tab_descriptions"
  );
  const customTabDescriptions: Record<string, string> =
    tabDescriptionsSection?.descriptions || {};

  const gallerySettingsSec = pageData?.sections?.find(
    (s: any) => s.type === "gallery_settings"
  );
  const defaultCategorySubtitle =
    gallerySettingsSec?.categorySubtitle ||
    "Drag the horizontal handle on any card below to inspect Before vs. After precision";
  const categoryCtaText =
    gallerySettingsSec?.categoryCtaText || "Request Free Sample Edit";
  const categoryCtaLink = gallerySettingsSec?.categoryCtaLink || "/contact-us";
  const cardCompareLabel =
    gallerySettingsSec?.cardCompareLabel || "⇄ Slide to Compare";
  const beforeBadgeLabel = gallerySettingsSec?.beforeLabel || "BEFORE";
  const afterBadgeLabel = gallerySettingsSec?.afterLabel || "AFTER";
  const defaultCardCtaText = gallerySettingsSec?.cardCtaText || "Try Free";
  const defaultCardCtaLink = gallerySettingsSec?.cardCtaLink || "/contact-us";
  const emptyStateMessage =
    gallerySettingsSec?.emptyStateMessage ||
    "No sample comparison items found for this service category.";

  const activeCategorySubtitle =
    customTabDescriptions[activeTab.id]?.trim() || defaultCategorySubtitle;

  const ctaSection = pageData?.sections?.find((s: any) => s.type === "cta");
  const showCta = ctaSection?.visible !== false;
  const ctaBadge = ctaSection?.badge || "Free Pilot Assessment";
  const ctaBadgeIcon = normalizeFaIcon(ctaSection?.badgeIcon, "fa-solid fa-wand-magic-sparkles");
  const ctaTitle = ctaSection?.title || "Want to Test Our Quality on Your Own Images?";
  const ctaDescription =
    ctaSection?.description ||
    "Send us up to 5 raw photos today for a complimentary sample edit calibrated to your exact studio guidelines.";
  const ctaBtnText = ctaSection?.buttonText || "Claim 5 Free Edits";
  const ctaBtnLink = ctaSection?.buttonLink || "/contact-us";
  const ctaSecondaryText = ctaSection?.secondaryButtonText || "Explore All Services";
  const ctaSecondaryLink = ctaSection?.secondaryButtonLink || "/services";

  return (
    <div className="portfolio-page bg-[#FAF8FB]">
      {/* 1. MODERN HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF5FB] via-white to-[#F3E8F6] border-b border-[#E5DCE8] py-14 md:py-20">
        <div
          className="absolute inset-0 opacity-[0.045] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#331638 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-24 right-0 w-96 h-96 bg-[#331638]/[0.06] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="banner-badge-attractive">
                <span className="banner-badge-dot"></span>
                <i className={`${heroIcon} text-[#331638]`}></i>
                <span>{heroBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B0B1E] tracking-tight leading-[1.12] mt-2 !mb-3">
                {heroTitle}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#5C4D61] leading-relaxed !mb-4">
                {heroSubtitle}
              </p>

              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-sm text-[#5C4D61] list-none p-0 m-0">
                  <li>
                    <Link href="/" className="text-[#331638] hover:underline font-semibold">
                      {breadcrumbHomeLabel}
                    </Link>
                  </li>
                  <li className="text-[#A692AC]">&gt;</li>
                  <li className="text-[#1B0B1E] font-semibold">{breadcrumbCurrentLabel}</li>
                </ol>
              </nav>
            </div>

            {/* Right-aligned Portfolio Summary Strip */}
            {showSummaryStats && (
              <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-white/95 backdrop-blur-md border border-[#E5DCE8] rounded-2xl p-4 sm:p-5 shadow-sm shrink-0">
                <div className="px-2 sm:px-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#331638] tabular-nums">
                    {stat1Value}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C4D61] mt-0.5">
                    {stat1Label}
                  </div>
                </div>
                <div className="px-2 sm:px-3 border-x border-[#E5DCE8] text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#1B0B1E] tabular-nums">
                    {stat2Value}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C4D61] mt-0.5">
                    {stat2Label}
                  </div>
                </div>
                <div className="px-2 sm:px-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6B3278] tabular-nums">
                    {stat3Value}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C4D61] mt-0.5">
                    {stat3Label}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. MAIN GALLERY TABS & COMPARISON GRID */}
      <section className="py-12 md:py-16 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-20 flex justify-center">
              <BrandLoader size="lg" message="Loading sample galleries..." />
            </div>
          ) : (
            <div className="space-y-10">
              {/* Interactive Category Pill Tabs */}
              {tabs.length > 0 && (
                <div className="bg-white rounded-2xl p-2.5 border border-[#E5DCE8] shadow-sm">
                  <div className="flex items-center justify-start lg:justify-center flex-nowrap lg:flex-wrap gap-2 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
                    {tabs.map((tab) => {
                      const isActive = tab.id === activeTab.id;
                      const tabIcon = resolveTabIcon(tab, customTabIcons);
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTabId(tab.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none ${
                            isActive
                              ? "bg-[#331638] text-white shadow-md shadow-[#331638]/20"
                              : "bg-[#FAF8FB] text-[#5C4D61] hover:bg-[#F7F1F8] hover:text-[#331638] border border-[#E5DCE8]"
                          }`}
                        >
                          <i
                            className={`${tabIcon} text-xs ${
                              isActive ? "text-[#E9D5FF]" : "text-[#331638]"
                            }`}
                          ></i>
                          <span>{tab.name}</span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-white text-[#5C4D61] border border-[#E5DCE8]"
                            }`}
                          >
                            {tab.items?.length || 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Active Category Header Bar */}
              {activeTab && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5DCE8]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F3E8F6] border border-[#DFC7E5] text-[#331638] flex items-center justify-center text-base shadow-2xs">
                      <i className={resolveTabIcon(activeTab, customTabIcons)}></i>
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B0B1E] tracking-tight !mb-0">
                        {activeTab.name}
                      </h2>
                      <p className="text-xs text-[#5C4D61] !mb-0">
                        {activeCategorySubtitle}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={categoryCtaLink}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-[#331638] bg-[#F7F1F8] hover:bg-[#331638] hover:text-white border border-[#E5D4E8] transition-all self-start sm:self-auto"
                  >
                    <span>{categoryCtaText}</span>
                    <i className="fa-solid fa-arrow-right text-[10px]"></i>
                  </Link>
                </div>
              )}

              {/* Gallery Grid */}
              {activeTab && activeTab.items && activeTab.items.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {activeTab.items.map((item, index) => (
                    <div
                      key={item.id || index}
                      className="group bg-white p-4 sm:p-5 rounded-3xl border border-[#E5DCE8] shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(51,22,56,0.16)] hover:border-[#331638]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8FB] text-[#331638] border border-[#E5DCE8] text-[10.5px] font-bold">
                          <i className={`${resolveTabIcon(activeTab, customTabIcons)} text-[#331638] text-[10px]`}></i>
                          <span className="truncate max-w-[140px]">{activeTab.name}</span>
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#6B5B70]">
                          {cardCompareLabel}
                        </span>
                      </div>

                      <div className="w-full mb-4 rounded-2xl overflow-hidden border border-[#E5DCE8]">
                        <ImageComparisonSlider
                          beforeSrc={item.beforeSrc}
                          afterSrc={item.afterSrc}
                          beforeAlt={item.beforeAlt || `${item.title} Before`}
                          afterAlt={item.afterAlt || `${item.title} After`}
                          beforeLabel={beforeBadgeLabel}
                          afterLabel={afterBadgeLabel}
                        />
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#E5DCE8]/70 flex items-center justify-between gap-3">
                        <h3
                          className="text-[#1B0B1E] font-bold text-sm md:text-[15px] leading-snug !mb-0 truncate"
                          title={item.title}
                        >
                          {item.title}
                        </h3>
                        <Link
                          href={item.ctaLink || defaultCardCtaLink}
                          className="text-xs font-bold text-[#331638] hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <span>{item.ctaText || defaultCardCtaText}</span>
                          <i className="fa-solid fa-arrow-right text-[10px]"></i>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-[#E5DCE8] text-[#5C4D61]">
                  <i className="fa-regular fa-images text-3xl text-[#A692AC] mb-3 block"></i>
                  <p className="text-sm font-medium">
                    {emptyStateMessage}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. UNIFIED PROFESSIONAL CTA SECTION */}
      {showCta && (
        <PageCTA
          badge={ctaBadge}
          badgeIcon={ctaBadgeIcon}
          title={ctaTitle}
          description={ctaDescription}
          buttonText={ctaBtnText}
          buttonLink={ctaBtnLink}
          secondaryButtonText={ctaSecondaryText}
          secondaryButtonLink={ctaSecondaryLink}
        />
      )}
    </div>
  );
};
