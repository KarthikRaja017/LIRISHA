"use client";

import React from "react";
import { normalizeFaIcon } from "@/lib/icons";

export interface StatItem {
  count: string;
  label: string;
  icon: string;
  alt?: string;
  iconClass?: string;
}

export interface CounterSectionProps {
  initialStats?: StatItem[];
}

export const CounterSection: React.FC<CounterSectionProps> = ({ initialStats }) => {
  const defaultStats: StatItem[] = [
    {
      count: "13+",
      label: "Years of Studio Craft",
      icon: "/images/homepage/icon-experience.webp",
      alt: "Years of Experience",
    },
    {
      count: "1000+",
      label: "Enterprise Projects Completed",
      icon: "/images/homepage/icon-projects.webp",
      alt: "Completed Projects",
    },
    {
      count: "1300+",
      label: "Global Photographers & Studios",
      icon: "/images/homepage/icon-clients.webp",
      alt: "Happy Clients",
    },
    {
      count: "05+",
      label: "International Industry Awards",
      icon: "/images/homepage/icon-award.webp",
      alt: "Awards Rewarded",
    },
  ];

  const activeStats = initialStats && initialStats.length > 0 ? initialStats : defaultStats;

  return (
    <section className="relative z-30 -mt-10 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 reveal-group">
        {activeStats.map((stat, idx) => {
          const codeLabel = `KPI // ${String(idx + 1).padStart(2, "0")}`;
          return (
            <div
              key={idx}
              className="group industrial-card relative reveal-card overflow-hidden bg-white/95 backdrop-blur-xl border border-[#E2DAE6] rounded-2xl p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(27,11,30,0.14)] hover:shadow-[0_22px_48px_-12px_rgba(51,22,56,0.24)] hover:border-[#331638]/55 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Precision top accent rule */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#331638] via-[#5B2866] to-[#9333EA] opacity-85 group-hover:opacity-100 transition-opacity" />

              {/* Monospace telemetry bar */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#EFE9F2]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#7E6E85] group-hover:text-[#331638] transition-colors">
                  {codeLabel}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#331638]/35 group-hover:bg-[#331638] transition-colors" />
              </div>

              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight tabular-nums text-[#1B0B1E] group-hover:text-[#331638] transition-colors">
                  {stat.count}
                </span>
                <div className="industrial-icon-socket w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#F4EFF6] border border-[#E2D6E7] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#331638] group-hover:border-[#331638] text-[#331638] group-hover:text-white transition-all duration-200 shadow-sm shrink-0">
                  {stat.iconClass && stat.iconClass.includes("fa-") ? (
                    <i className={`${normalizeFaIcon(stat.iconClass, "fa-solid fa-award")} text-lg text-[#331638] group-hover:text-white transition-colors`} />
                  ) : stat.icon && stat.icon.includes("fa-") ? (
                    <i className={`${normalizeFaIcon(stat.icon, "fa-solid fa-award")} text-lg text-[#331638] group-hover:text-white transition-colors`} />
                  ) : stat.icon ? (
                    <img
                      src={stat.icon}
                      alt={stat.alt || stat.label}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain transition-all duration-200 group-hover:brightness-0 group-hover:invert"
                    />
                  ) : (
                    <i className="fa-solid fa-award text-lg text-[#331638] group-hover:text-white transition-colors" />
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#5C4D61] leading-snug mb-0">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
