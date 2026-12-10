"use client";

import React from "react";
import Link from "next/link";

export interface PageCTAProps {
  badge?: string;
  badgeIcon?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  buttonIcon?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  trustItems?: string[];
}

const defaultTrustItems = [
  "12–24h Turnaround",
  "5 Free Sample Edits",
  "Bilateral NDA Protection",
];

export const PageCTA: React.FC<PageCTAProps> = ({
  badge = "Studio Partnership",
  badgeIcon = "fa-solid fa-sparkles",
  title = "Ready to Elevate Your Post-Production Workflow?",
  description = "Send us up to 5 raw sample images today for a complimentary pilot edit calibrated to your studio guidelines.",
  buttonText = "Get Free Quote & Sample",
  buttonLink = "/contact-us",
  buttonIcon = "fa-solid fa-arrow-right",
  secondaryButtonText = "View Sample Gallery",
  secondaryButtonLink = "/sample-images",
  trustItems = defaultTrustItems,
}) => {
  return (
    <section className="py-16 lg:py-20 bg-[#160819] text-white relative overflow-hidden border-t border-white/10">
      {/* Subtle Architectural Grid & Plum Ambient Glow */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute -top-32 right-1/4 w-[420px] h-[420px] bg-[#6B3278]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[380px] h-[380px] bg-[#331638]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-[28px] bg-gradient-to-br from-[#331638]/90 via-[#240F29]/95 to-[#160819]/95 border border-white/15 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] p-8 sm:p-10 lg:p-14 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#E9D5FF] bg-white/10 border border-white/15 mb-4">
                <i className={`${badgeIcon} text-[#D8B4FE] text-[10px]`} />
                <span>{badge}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.18] mb-3.5">
                {title}
              </h2>

              <p className="text-sm sm:text-base text-[#D7C8DB] leading-relaxed mb-6">
                {description}
              </p>

              {/* Trust Micro-Assurances */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/85">
                {trustItems.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2">
                    <i className="fa-solid fa-circle-check text-[#D8B4FE] text-[11px]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Stack */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Link
                href={buttonLink}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-[#F3E8FF] text-[#331638] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap"
              >
                <span>{buttonText}</span>
                <i className={`${buttonIcon} text-[11px]`} />
              </Link>

              {secondaryButtonText && secondaryButtonLink && (
                <Link
                  href={secondaryButtonLink}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap"
                >
                  <span>{secondaryButtonText}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageCTA;
