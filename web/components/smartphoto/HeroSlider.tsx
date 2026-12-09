"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCreative, EffectCoverflow, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-creative";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

interface SlideData {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  link: string;
  alt: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    image: "/Portfolio/Real Estate/Day to Dusk/Real Estate11_1.jpg",
    category: "Real Estate Media",
    title: "Real Estate Image Editing & Floor Plans",
    description:
      "Transform MLS listings into magazine-grade visuals. Overnight HDR exposure blending, day-to-dusk virtual twilight, 360 tours, and precision 2D/3D floor plans with 12–24h turnaround.",
    link: "/real-estate",
    alt: "Real Estate Image Editing Services",
  },
  {
    id: 2,
    image: "/Portfolio/Portrait Editing/1a.jpg",
    category: "Portrait Retouching",
    title: "High-End Portrait Editing Services",
    description:
      "Flawless frequency separation, natural skin pore retention, corporate headshot grooming, and subtle stray hair removal that elevates editorial beauty while keeping authentic textures.",
    link: "/portrait",
    alt: "Portrait Photo Editing Services",
  },
  {
    id: 3,
    image: "/Portfolio/CLipping/1_2.jpg",
    category: "Image Clipping",
    title: "Handcrafted Image Clipping & Masking",
    description:
      "Pixel-perfect handmade Photoshop pen tool clipping paths, pure #FFFFFF Amazon white backgrounds, and alpha channel hair masking with 100% vector accuracy.",
    link: "/image-clipping",
    alt: "Image Clipping and Background Removal Services",
  },
  {
    id: 4,
    image: "/Portfolio/Portrait Editing/DSC_5619_1.jpg",
    category: "Wedding & Events",
    title: "Wedding Photo Post Processing",
    description:
      "Comprehensive backend post-production for wedding photographers. High-volume RAW culling, custom Lightroom preset matching, ceremony tone balancing, and album cover hero retouching.",
    link: "/wedding-photo-post-processing",
    alt: "Wedding Photo Post Processing Services",
  },
];

export interface HeroTrustBadge {
  icon: string;
  text: string;
}

export type HeroTransitionEffect = "creative" | "slide" | "coverflow";

export interface HeroSliderProps {
  initialSlides?: SlideData[];
  heroConfig?: {
    primaryCtaText?: string;
    primaryCtaLink?: string;
    primaryCtaIcon?: string;
    secondaryCtaText?: string;
    transitionEffect?: HeroTransitionEffect;
    trustBadges?: HeroTrustBadge[];
  };
}

const defaultTrustBadges: HeroTrustBadge[] = [
  { icon: "fa-solid fa-bolt", text: "12–24h Rush Turnaround" },
  { icon: "fa-solid fa-shield-halved", text: "Bilateral NDA" },
  { icon: "fa-solid fa-users", text: "50+ Adobe Certified Artists" },
];

export const HeroSlider: React.FC<HeroSliderProps> = ({ initialSlides, heroConfig }) => {
  const activeSlides = initialSlides && initialSlides.length > 0 ? initialSlides : slides;
  const primaryCtaText = heroConfig?.primaryCtaText || "Claim 5 Free Edits";
  const primaryCtaLink = heroConfig?.primaryCtaLink || "/contact-us";
  const primaryCtaIcon = heroConfig?.primaryCtaIcon || "fa-solid fa-arrow-right";
  const secondaryCtaText = heroConfig?.secondaryCtaText || "Explore Services";
  const rawEffect = heroConfig?.transitionEffect as string | undefined;
  const transitionEffect: HeroTransitionEffect =
    rawEffect === "slide" || rawEffect === "coverflow" ? rawEffect : "creative";
  const trustBadges =
    heroConfig?.trustBadges && heroConfig.trustBadges.length > 0
      ? heroConfig.trustBadges
      : defaultTrustBadges;

  return (
    <div className="relative overflow-hidden w-full bg-slate-950 group">
      <Swiper
        key={transitionEffect}
        modules={[Pagination, Autoplay, EffectCreative, EffectCoverflow, Navigation]}
        effect={transitionEffect}
        grabCursor={true}
        creativeEffect={
          transitionEffect === "creative"
            ? {
                prev: {
                  shadow: true,
                  translate: ["-25%", 0, -1],
                  opacity: 0.65,
                },
                next: {
                  translate: ["100%", 0, 0],
                },
              }
            : undefined
        }
        coverflowEffect={
          transitionEffect === "coverflow"
            ? {
                rotate: 25,
                stretch: 0,
                depth: 140,
                modifier: 1,
                slideShadows: true,
              }
            : undefined
        }
        speed={850}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        pagination={{
          clickable: true,
          el: ".hero-custom-pagination",
          bulletClass: "swiper-pagination-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active",
        }}
        navigation={{
          prevEl: ".hero-slider-prev-btn",
          nextEl: ".hero-slider-next-btn",
        }}
        className="slide-swiper relative w-full"
      >
        {activeSlides.map((slide, index) => {
          const fallbackBanner =
            slides[index % slides.length]?.image || "/images/homepage/banner-1.webp";
          return (
            <SwiperSlide key={slide.id || index}>
              <div className="relative overflow-hidden w-full h-[86dvh] min-h-[620px] sm:h-[84dvh] sm:min-h-[620px] lg:h-[90dvh] lg:min-h-[680px]">
                {/* Background Image with Ken Burns zoom */}
                <img
                  src={slide.image || fallbackBanner}
                  alt={slide.alt || "Banner"}
                  className="slide-img no-reveal absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== fallbackBanner && !target.src.endsWith(fallbackBanner)) {
                      target.src = fallbackBanner;
                    }
                  }}
                />

                {/* Cinematic Vignette & Ambient Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/25 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none" />
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                  }}
                />

                {/* Content Container */}
                <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                  <div className="max-w-xl lg:max-w-2xl pt-28 pb-32 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-36">
                    {/* Headline */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.1] mb-4 drop-shadow-md">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-slate-200/95 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 drop-shadow max-w-xl">
                      {slide.description}
                    </p>

                    {/* CTA Button Group */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                      <Link
                        href={primaryCtaLink}
                        className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 shadow-xl shadow-blue-600/35 hover:shadow-blue-500/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
                      >
                        <span>{primaryCtaText}</span>
                        <i className={`${primaryCtaIcon} text-xs`} />
                      </Link>

                      <Link
                        href={slide.link}
                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
                        aria-label={`Explore ${slide.category}`}
                      >
                        <span>{secondaryCtaText}</span>
                      </Link>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-4 border-t border-white/15 text-xs font-semibold text-slate-200">
                      {trustBadges.map((tb, tbIdx) => (
                        <div
                          key={tbIdx}
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-sm"
                        >
                          <i className={`${tb.icon || "fa-solid fa-circle-check"} text-cyan-400 text-[11px]`} />
                          <span>{tb.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}

        {/* Desktop Navigation Arrows */}
        <button
          type="button"
          className="hero-slider-prev-btn absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-950/60 hover:bg-blue-600 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-2xl opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 -translate-x-0.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          className="hero-slider-next-btn absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-950/60 hover:bg-blue-600 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-2xl opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 translate-x-0.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Bottom Floating Glass Dock Pagination */}
        <div className="hero-custom-pagination swiper-pagination swiper-pagination-bullets z-30 pointer-events-auto"></div>
      </Swiper>
    </div>
  );
};

export default HeroSlider;
