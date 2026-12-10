"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceCategory } from "@/types/content";
import { ImageComparisonSlider } from "./ImageComparisonSlider";
import { PageCTA } from "./PageCTA";
import { InnerPageHero } from "./InnerPageHero";
import { normalizeFaIcon } from "@/lib/icons";


interface ServiceDetailProps {
  service: ServiceCategory;
}

export const ServiceDetailContent: React.FC<ServiceDetailProps> = ({ service }) => {
  return (
    <div className="service-detail-page bg-white">
      {/* 1. MODERN INDUSTRIAL HERO BANNER */}
      <InnerPageHero
        parentBreadcrumb={{ label: "Services", href: "/services" }}
        breadcrumbCurrent={service.name}
        badge="Professional Image Editing"
        badgeIcon={service.iconClass}
        title={service.name}
        description={service.tagline}
        actions={
          <>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white hover:bg-[#FAF5FB] text-[#331638] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xl shadow-black/25 transition-all hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>Request Free Pilot Trial</span>
              <i className="fa-solid fa-arrow-right text-[11px]" />
            </Link>
            <Link
              href="/sample-images"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-bold uppercase tracking-wider backdrop-blur-md transition-all hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>Sample Gallery</span>
            </Link>
          </>
        }
        rightSlot={
          <div className="rounded-2xl bg-[#1F0B24]/95 border border-white/15 p-4 sm:p-5 shadow-2xl space-y-3 backdrop-blur-xl">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E9D5FF]">
                  SERVICE // SPECIFICATIONS
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-[#D7C8DB]">
                ACTIVE LINE
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-3">
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C7B3CC]">Turnaround</div>
                <div className="font-display text-sm sm:text-base font-bold text-white mt-0.5">{service.turnaroundTime || "12–24 Hours"}</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-3">
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C7B3CC]">Specialties</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#E9D5FF] mt-0.5">{service.subServices?.length || 0} Modules</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-3">
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C7B3CC]">Quality SLA</div>
                <div className="font-display text-sm sm:text-base font-bold text-emerald-400 mt-0.5">99.4% Pass</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-3">
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C7B3CC]">Deliverables</div>
                <div className="font-display text-sm sm:text-base font-bold text-white mt-0.5">PSD / TIFF / JPG</div>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. OVERVIEW & BEFORE/AFTER SHOWCASE */}
      <section className="py-16 bg-white border-b border-[#E5DCE8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-[#331638] text-xs font-bold uppercase tracking-widest">
                Overview &amp; Value
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0B1E] mt-1.5 mb-4 tracking-tight leading-tight">
                Scale Your Production Without Compromising on Quality
              </h2>
              <p className="text-[#5C4D61] text-base leading-relaxed mb-4">
                {service.fullDesc}
              </p>
              <p className="text-[#6B5B70] text-sm leading-relaxed mb-6">
                One Nine acts as a seamless extension of your in-house creative team. Our dedicated Adobe-certified specialists execute pixel-level adjustments while maintaining rigorous turnaround SLAs.
              </p>

              {/* Metrics Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-[#FAF8FB] p-3.5 rounded-xl border border-[#E5DCE8] text-center">
                  <div className="text-xs text-[#5C4D61] font-medium">Turnaround</div>
                  <div className="text-base font-bold text-[#331638]">{service.turnaroundTime}</div>
                </div>
                <div className="bg-[#FAF8FB] p-3.5 rounded-xl border border-[#E5DCE8] text-center">
                  <div className="text-xs text-[#5C4D61] font-medium">Format</div>
                  <div className="text-base font-bold text-[#1B0B1E]">PSD / TIFF / JPG</div>
                </div>
                <div className="bg-[#FAF8FB] p-3.5 rounded-xl border border-[#E5DCE8] text-center col-span-2 sm:col-span-1">
                  <div className="text-xs text-[#5C4D61] font-medium">Quality SLA</div>
                  <div className="text-base font-bold text-[#331638]">99.4% Pass</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="btn-brand-primary px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2 shadow-md"
                >
                  Request Free Pilot Trial
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
                <Link
                  href="/sample-images"
                  className="btn-brand-secondary px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2"
                >
                  View Sample Images
                </Link>
              </div>
            </div>

            {/* Comparison Slider */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF8FB] p-4 rounded-3xl border border-[#E5DCE8] shadow-sm flex flex-col items-center">
                <div className="w-full max-w-[520px]">
                  <ImageComparisonSlider
                    beforeSrc={service.beforeSrc}
                    afterSrc={service.afterSrc}
                    beforeAlt={service.beforeAlt}
                    afterAlt={service.afterAlt}
                    title={service.name}
                  />
                </div>
                <div className="flex justify-between w-full mt-3 text-xs text-[#5C4D61] px-2 font-medium">
                  <span>&#9664; Slide Left: BEFORE</span>
                  <span>Slide Right: AFTER &#9654;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUB-SERVICES BREAKDOWN */}
      <section className="py-16 bg-[#FAF8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#331638] text-xs font-bold uppercase tracking-widest">
              Specialized Sub-Services
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0B1E] mt-1.5 mb-3">
              Included {service.name} Solutions
            </h2>
            <p className="text-[#5C4D61] text-sm md:text-base">
              Customized post-production options designed to meet your specific commercial requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.subServices.map((sub) => {
              const subUrl = sub.link
                ? sub.link.replace(/\.php$/, '')
                : `/${service.slug}/${sub.id}`;
              return (
                <div
                  key={sub.id || sub.name}
                  className="group industrial-card bg-white p-6 rounded-2xl border border-[#E2DAE6] shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(51,22,56,0.18)] hover:border-[#331638]/55 transition-all hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="industrial-icon-socket w-11 h-11 rounded-xl bg-[#F4EFF6] border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:border-[#331638] group-hover:text-white flex items-center justify-center text-base mb-4 transition-all duration-200 shadow-sm shrink-0">
                      <i className={`${normalizeFaIcon(sub.iconClass, 'fa-solid fa-wand-magic-sparkles')} text-[#331638] group-hover:text-white transition-colors`}></i>
                    </div>
                    <h3 className="text-lg font-bold text-[#1B0B1E] mb-2">
                      <Link href={subUrl} className="hover:text-[#331638] transition-colors">
                        {sub.name}
                      </Link>
                    </h3>
                    <p className="text-[#5C4D61] text-sm leading-relaxed mb-4">
                      {sub.description}
                    </p>
                    {sub.features && sub.features.length > 0 && (
                      <ul className="space-y-1.5 mb-6 text-xs text-[#5C4D61]">
                        {sub.features.map((feat, fi) => (
                          <li key={fi} className="flex items-center gap-2">
                            <i className="fa-solid fa-circle-check text-[#331638] text-[10px]"></i>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#E5DCE8]/70 mt-2">
                    <Link
                      href={subUrl}
                      className="text-xs font-bold text-[#331638] hover:underline inline-flex items-center gap-1.5"
                    >
                      View Details &rarr;
                    </Link>
                    <Link
                      href="/contact-us"
                      className="text-xs font-semibold text-[#5C4D61] hover:text-[#331638]"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL DELIVERABLES & SPECS */}
      <section className="py-16 bg-white border-t border-[#E5DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1B0B1E] mb-4">
                Deliverables &amp; Technical Standards
              </h2>
              <p className="text-[#5C4D61] text-sm leading-relaxed mb-6">
                All files are processed using genuine Adobe Creative Cloud licenses, color-calibrated IPS displays, and strict color-space management (sRGB, Adobe RGB 1998, or CMYK).
              </p>

              <div className="space-y-3">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8FB] border border-[#E5DCE8]">
                    <i className="fa-solid fa-file-image text-[#331638] text-lg"></i>
                    <span className="text-sm font-semibold text-[#1B0B1E]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-[#1A0A1D] to-[#331638] text-white p-8 rounded-3xl relative overflow-hidden border border-white/10 shadow-xl">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">Need a Custom Specification?</h3>
                  <p className="text-[#D7C8DB] text-sm leading-relaxed mb-6">
                    We routinely build customized batch actions, specific naming conventions, and layer structures tailored to our clients&apos; automated publishing pipelines.
                  </p>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F3E8FF] text-[#331638] font-bold text-sm shadow-md transition-all"
                  >
                    <span>Discuss Custom Workflow</span>
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UNIFIED PROFESSIONAL BOTTOM CTA */}
      <PageCTA
        badge="Dedicated Studio Team"
        badgeIcon="fa-solid fa-wand-magic-sparkles"
        title={`Ready to Outsource ${service.name}?`}
        description="Get started with a free sample test edit and dedicated account manager support within 12 hours."
        buttonText="Get Free Quote & Sample"
        buttonLink="/contact-us"
        secondaryButtonText="View Sample Gallery"
        secondaryButtonLink="/sample-images"
      />
    </div>
  );
};
