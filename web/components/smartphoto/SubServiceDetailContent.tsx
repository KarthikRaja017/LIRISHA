"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ServiceCategory, SubServiceItem } from "@/types/content";
import { getServiceBySlug } from "@/lib/api/content";
import { ImageComparisonSlider } from "./ImageComparisonSlider";
import { PageCTA } from "./PageCTA";

interface SubServiceDetailProps {
  categorySlug: string;
  subServiceSlug: string;
  title: string;
  tagline?: string;
  description: string;
  beforeSrc?: string;
  afterSrc?: string;
  features?: string[];
  parentCategory?: ServiceCategory;
}

export const SubServiceDetailContent: React.FC<SubServiceDetailProps> = ({
  categorySlug,
  subServiceSlug,
  title,
  tagline,
  description,
  beforeSrc,
  afterSrc,
  features,
  parentCategory: initialParentCategory,
}) => {
  const [parentCategory, setParentCategory] = useState<ServiceCategory | null>(
    initialParentCategory || null
  );

  useEffect(() => {
    if (categorySlug) {
      getServiceBySlug(categorySlug).then((data) => {
        if (data) setParentCategory(data);
      });
    }
  }, [categorySlug]);

  // Match subservice dynamically from database
  const matchedSubService = parentCategory?.subServices?.find((s) => {
    if (!s) return false;
    const linkSlug = s.link ? s.link.split("/").filter(Boolean).pop()?.replace(/\.php$/, "") : "";
    return (
      s.id === subServiceSlug ||
      linkSlug === subServiceSlug ||
      s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === subServiceSlug
    );
  });

  const resolvedTitle = matchedSubService?.name || title;
  const resolvedDescription = matchedSubService?.description || description;
  const resolvedFeatures =
    matchedSubService?.features && matchedSubService.features.length > 0
      ? matchedSubService.features
      : features;
  const resolvedTagline =
    matchedSubService?.tagline ||
    tagline ||
    `Professional ${resolvedTitle} with 12-24h turnaround and 100% satisfaction guarantee.`;

  const defaultBefore =
    matchedSubService?.beforeSrc || beforeSrc || parentCategory?.beforeSrc || "";
  const defaultAfter =
    matchedSubService?.afterSrc || afterSrc || parentCategory?.afterSrc || "";

  const parentName = parentCategory?.name || "Services";
  const parentSlug = parentCategory?.slug || categorySlug;
  const parentIcon = parentCategory?.iconClass || "fa-solid fa-layer-group";
  const siblingSubServices = parentCategory?.subServices || [];

  return (
    <div className="subservice-page-inner bg-white">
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
          <div className="max-w-3xl">
            <div className="banner-title-block mb-3">
              <div className="banner-badge-attractive">
                <span className="banner-badge-dot"></span>
                <i className={parentIcon}></i>
                <span>{parentName}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-[#1B0B1E] leading-tight mb-3">
                {resolvedTitle}
              </h1>
              <p className="text-base md:text-lg text-[#5C4D61] mt-2 max-w-2xl leading-relaxed">
                {resolvedTagline}
              </p>
            </div>
            <ul className="flex items-center gap-2 text-sm text-[#5C4D61] mt-4 list-none p-0 flex-wrap">
              <li>
                <Link href="/" className="text-[#331638] hover:underline font-semibold">
                  Home
                </Link>
              </li>
              <li className="text-[#A692AC]">&gt;</li>
              <li>
                <Link href="/services" className="text-[#331638] hover:underline font-semibold">
                  Services
                </Link>
              </li>
              <li className="text-[#A692AC]">&gt;</li>
              <li>
                <Link href={`/${parentSlug}`} className="text-[#331638] hover:underline font-semibold">
                  {parentName}
                </Link>
              </li>
              <li className="text-[#A692AC]">&gt;</li>
              <li className="text-[#1B0B1E] font-semibold">{resolvedTitle}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT & BEFORE/AFTER */}
      <section className="py-16 bg-white border-b border-[#E5DCE8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-[#331638] text-xs font-bold uppercase tracking-widest">
                Service Overview
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#1B0B1E] mt-1.5 mb-4 leading-tight">
                High-Quality, Consistent {resolvedTitle} Solutions
              </h2>
              <p className="text-[#5C4D61] text-base leading-relaxed mb-4">
                {resolvedDescription}
              </p>
              <p className="text-[#6B5B70] text-sm leading-relaxed mb-6">
                Our specialized editing team delivers handcrafted quality adhering strictly to your color standards, file format specifications, and turnaround timelines.
              </p>

              {/* Key Features */}
              {resolvedFeatures && resolvedFeatures.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B5B70] mb-3">
                    Key Deliverables &amp; Capabilities:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {resolvedFeatures.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[#1B0B1E]">
                        <i className="fa-solid fa-circle-check text-[#331638] text-xs shrink-0"></i>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  href="/contact-us"
                  className="btn-brand-primary px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2 shadow-md"
                >
                  Order Free Sample Edit
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
                <Link
                  href="/sample-images"
                  className="btn-brand-secondary px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2"
                >
                  View Sample Gallery
                </Link>
              </div>
            </div>

            {/* Comparison Slider */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF8FB] p-4 rounded-3xl border border-[#E5DCE8] shadow-sm flex flex-col items-center">
                <div className="w-full max-w-[520px]">
                  <ImageComparisonSlider
                    beforeSrc={defaultBefore}
                    afterSrc={defaultAfter}
                    beforeAlt={`${resolvedTitle} Before`}
                    afterAlt={`${resolvedTitle} After`}
                    title={resolvedTitle}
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

      {/* 3. RELATED SIBLING SUB-SERVICES */}
      <section className="py-14 bg-[#FAF8FB] border-b border-[#E5DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <div>
              <h3 className="text-xl md:text-2xl font-extrabold text-[#1B0B1E]">
                More in {parentName}
              </h3>
              <p className="text-xs md:text-sm text-[#5C4D61] mt-1">
                Explore complementary post-production services from our dedicated studio team.
              </p>
            </div>
            <Link
              href={`/${parentSlug}`}
              className="text-xs font-bold uppercase tracking-wider text-[#331638] hover:underline"
            >
              View All {parentName} Services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {siblingSubServices.slice(0, 3).map((sub) => (
              <div
                key={sub.id}
                className="group bg-white p-5 rounded-2xl border border-[#E5DCE8] shadow-xs hover:shadow-[0_16px_36px_-12px_rgba(51,22,56,0.14)] hover:border-[#331638]/40 transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-[#1B0B1E] group-hover:text-[#331638] transition-colors text-base mb-2">{sub.name}</h4>
                  <p className="text-xs text-[#5C4D61] leading-relaxed mb-4">{sub.description}</p>
                </div>
                <Link
                  href={sub.link ? sub.link.replace(/\.php$/, '') : `/${parentSlug}/${sub.id}`}
                  className="text-xs font-bold text-[#331638] hover:underline inline-flex items-center gap-1"
                >
                  Learn More &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UNIFIED PROFESSIONAL CTA */}
      <PageCTA
        badge="Risk-Free Pilot Project"
        badgeIcon="fa-solid fa-wand-magic-sparkles"
        title={`Ready to Get Started with ${resolvedTitle}?`}
        description="Send your raw files today for an instant free sample edit and personalized volume rate estimate."
        buttonText="Get Free Quote & Sample"
        buttonLink="/contact-us"
        secondaryButtonText="View Sample Gallery"
        secondaryButtonLink="/sample-images"
      />
    </div>
  );
};
