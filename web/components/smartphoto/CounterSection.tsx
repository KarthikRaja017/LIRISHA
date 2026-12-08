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
            className="group relative reveal-card overflow-hidden bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-[0_12px_36px_-8px_rgba(7,21,47,0.12)] hover:shadow-[0_20px_44px_-8px_rgba(18,101,232,0.18)] hover:border-blue-300 transition-all duration-300 hover:-translate-y-1"
          >
            {/* Subtle top accent line */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-600 to-indigo-600 opacity-75 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight tabular-nums bg-gradient-to-r from-slate-900 via-blue-700 to-cyan-600 bg-clip-text text-transparent">
                {stat.count}
              </span>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100/80 flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-xs text-[#1265E8] text-lg">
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
