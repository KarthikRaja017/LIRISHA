"use client";

import React from "react";
import Link from "next/link";
import { normalizeFaIcon } from "@/lib/icons";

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
  badgeIcon = "fa-solid fa-wand-magic-sparkles",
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
    <section className="py-10 sm:py-14 lg:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#331638] via-[#4A2052] to-[#6B3278] border border-[#8B3FA0]/35 shadow-[0_26px_64px_-16px_rgba(51,22,56,0.42)] p-5 sm:p-10 lg:p-14 text-white">
          {/* Subtle Architectural Grid & Ambient Highlights */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="absolute -top-28 -right-24 w-96 h-96 bg-[#D8B4FE]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-28 -left-24 w-80 h-80 bg-[#160819]/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase tracking-widest text-[#F3E8FF] bg-white/12 border border-white/20 backdrop-blur-sm mb-4">
                <i className={`${normalizeFaIcon(badgeIcon, "fa-solid fa-wand-magic-sparkles")} text-[#E9D5FF] text-[10px]`} />
                <span>{badge}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.18] mb-3.5">
                {title}
              </h2>

              <p className="text-sm sm:text-base text-[#EADDF0] leading-relaxed mb-6">
                {description}
              </p>

              {/* Trust Micro-Assurances */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/90">
                {trustItems.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2">
                    <i className="fa-solid fa-circle-check text-[#E9D5FF] text-[11px]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Stack */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 shrink-0">
              <Link
                href={buttonLink}
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-[#FAF5FB] text-[#331638] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] text-center sm:whitespace-nowrap"
              >
                <span>{buttonText}</span>
                <i className={`${normalizeFaIcon(buttonIcon, "fa-solid fa-arrow-right")} text-[11px]`} />
              </Link>

              {secondaryButtonText && secondaryButtonLink && (
                <Link
                  href={secondaryButtonLink}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-white/12 hover:bg-white/22 text-white border border-white/30 font-bold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] text-center sm:whitespace-nowrap"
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
