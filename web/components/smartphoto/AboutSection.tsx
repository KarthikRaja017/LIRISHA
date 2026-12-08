"use client";

import React from "react";
import Link from "next/link";

export interface AboutSectionProps {
  initialData?: {
    heading?: string;
    para1?: string;
    para2?: string;
  };
}

export const AboutSection: React.FC<AboutSectionProps> = ({ initialData }) => {
  const heading = initialData?.heading || "About One Nine Image Editing Specialists";
  const para1 =
    initialData?.para1 ||
    "One Nine is a global team of skilled photo editing specialists dedicated to absolute quality, precision, and delivery excellence. Comprised of experienced artists, One Nine channels collective domain knowledge towards transforming raw photos and commercial assets while consistently surpassing studio expectations.";
  const para2 =
    initialData?.para2 ||
    "We observed busy commercial photographers and creative agencies juggling between demanding shoots and exhausting post-processing. We stepped in as a seamless extension of their in-house team — delivering overnight turnarounds with 100% style consistency.";

  const pillars = [
    {
      icon: "fa-solid fa-bolt",
      title: "12–24h Overnight Delivery",
      desc: "Shoot by day, have high-resolution retouched files ready on your desk the next morning.",
    },
    {
      icon: "fa-solid fa-award",
      title: "200+ Certified Artists",
      desc: "Specialized teams for clipping, high-end skin retouching, jewelry, and architecture.",
    },
    {
      icon: "fa-solid fa-shield-halved",
      title: "Bilateral NDA & SFTP",
      desc: "Bank-grade data security with biometrically restricted terminals and zero data leakage.",
    },
    {
      icon: "fa-solid fa-sliders",
      title: "Custom Style Calibration",
      desc: "We adapt directly to your presets, color profiles, layer conventions, and delivery formats.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50/60 to-white overflow-hidden relative">
      {/* Subtle architectural background glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-100/35 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 space-y-6 reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50/90 border border-blue-200/70 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              {heading}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {para1}
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              {para2}
            </p>

            {/* Studio Assurance Strip */}
            <div className="grid grid-cols-3 gap-3 py-4 px-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">99.4%</div>
                <div className="text-[11px] font-semibold text-slate-500">First-Pass QA</div>
              </div>
              <div className="border-x border-slate-200/80 px-3">
                <div className="text-lg sm:text-xl font-extrabold text-blue-600 tabular-nums">24/7</div>
                <div className="text-[11px] font-semibold text-slate-500">Global Shifts</div>
              </div>
              <div className="pl-1">
                <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">5 Free</div>
                <div className="text-[11px] font-semibold text-slate-500">Sample Edits</div>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-blue-600 transition-all duration-200 shadow-md hover:-translate-y-0.5 active:scale-[0.97]"
              >
                <span>Learn More About Us</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all duration-200 shadow-2xs active:scale-[0.97]"
              >
                <span>Request Sample Batch</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Trust Pillars Bento Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 reveal-group">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden p-6 rounded-2xl bg-white border border-slate-200/85 shadow-[0_6px_24px_-8px_rgba(7,21,47,0.06)] hover:shadow-[0_18px_40px_-10px_rgba(18,101,232,0.14)] hover:border-blue-300 transition-all duration-200 hover:-translate-y-1 group reveal-card"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100/90 flex items-center justify-center text-blue-600 text-lg mb-4 group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white group-hover:border-transparent transition-all duration-200 shadow-2xs">
                  <i className={pillar.icon} />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
