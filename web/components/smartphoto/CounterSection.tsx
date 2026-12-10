"use client";

import React from "react";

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
        {activeStats.map((stat, idx) => (
          <div
            key={idx}
            className="group relative reveal-card overflow-hidden bg-white/95 backdrop-blur-xl border border-[#E5DCE8] rounded-2xl p-5 sm:p-6 shadow-[0_12px_36px_-8px_rgba(51,22,56,0.12)] hover:shadow-[0_20px_44px_-8px_rgba(51,22,56,0.22)] hover:border-[#331638]/40 transition-all duration-300 hover:-translate-y-1"
          >
            {/* Subtle top accent line */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#331638] via-[#5B2866] to-[#9333EA] opacity-80 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight tabular-nums bg-gradient-to-r from-[#1B0B1E] via-[#331638] to-[#6B3278] bg-clip-text text-transparent">
                {stat.count}
              </span>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#F7F1F8] border border-[#E5D4E8] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#331638] group-hover:text-white transition-all duration-200 shadow-xs text-[#331638] text-lg">
                {stat.iconClass && stat.iconClass.includes("fa-") ? (
                  <i className={stat.iconClass} />
                ) : stat.icon && stat.icon.includes("fa-") ? (
                  <i className={stat.icon} />
                ) : stat.icon ? (
                  <img
                    src={stat.icon}
                    alt={stat.alt || stat.label}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                  />
                ) : (
                  <i className="fa-solid fa-award" />
                )}
              </div>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
