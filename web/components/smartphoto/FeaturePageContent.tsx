"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getPageContent } from "@/lib/api/content";
import { PageContent } from "@/types/content";

export interface FeaturePageProps {
  pageType:
    | "security"
    | "quality"
    | "247-coverage"
    | "pricing"
    | "benefits"
    | "turnaround-time"
    | "compliant-software"
    | "adobe-specialized-artists"
    | "sitemap"
    | "glossary"
    | "privacy-policy"
    | "accessories";
}

export const FeaturePageContent: React.FC<FeaturePageProps> = ({ pageType }) => {
  const [dynamicPage, setDynamicPage] = useState<PageContent | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchPage = () => {
      getPageContent(pageType)
        .then((data) => {
          if (isMounted && data) {
            setDynamicPage(data);
          }
        })
        .catch((err) => {
          console.warn(`Could not load dynamic page for ${pageType}`, err);
        });
    };
    fetchPage();

    const handleCmsUpdate = (e: any) => {
      if (!e.detail || e.detail.type === "pages") {
        fetchPage();
      }
    };
    window.addEventListener("lirisha_cms_update", handleCmsUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener("lirisha_cms_update", handleCmsUpdate);
    };
  }, [pageType]);

  const contentConfig = {
    security: {
      badge: "Security & Data Protection",
      title: "Enterprise Data Security & Confidentiality",
      description:
        "At One Nine, we uphold strict information security management standards to safeguard our clients' intellectual property and digital visual assets.",
      icon: "fa-solid fa-shield-halved",
      sections: [
        {
          title: "Comprehensive Non-Disclosure Agreements (NDAs)",
          content:
            "Every engagement is backed by legally binding bilateral NDAs. All editing personnel undergo rigorous background checks and are bound by confidentiality obligations covering all client photographs, product blueprints, and unreleased assets.",
        },
        {
          title: "256-Bit SSL Encrypted File Transfers",
          content:
            "File transmissions are protected by enterprise-grade 256-bit SSL / TLS encryption across secure SFTP channels, private cloud containers, and dedicated client FTP endpoints.",
        },
        {
          title: "Restricted Access & Air-Gapped Workstations",
          content:
            "Our production facility operates with biometrically restricted access, disabled USB/removable storage on editor terminals, strict firewall rules, and zero unauthorized external data egress.",
        },
        {
          title: "Automated Data Archival & Purge Policies",
          content:
            "Completed project files are retained for 30 days for revision support, after which they are permanently and securely purged from our servers in compliance with GDPR and international data protection laws.",
        },
      ],
    },
    quality: {
      badge: "Quality Assurance",
      title: "Our Commitment to Flawless Quality & Precision",
      description:
        "Consistent, high-caliber image editing backed by senior Adobe-certified quality controllers and a structured two-tier review process.",
      icon: "fa-solid fa-circle-check",
      sections: [
        {
          title: "Multi-Tier QA Inspection Process",
          content:
            "Every single image undergoes a primary check by the senior retouching lead followed by an independent inspection by our dedicated Quality Assurance team before client dispatch.",
        },
        {
          title: "Calibrated IPS Color Management",
          content:
            "All editing suites are equipped with hardware-calibrated color-accurate IPS displays to ensure true-to-life Pantone and sRGB/AdobeRGB fidelity.",
        },
        {
          title: "Zero-Cost Rework Guarantee",
          content:
            "If any deliverable does not match your creative brief or technical guidelines, we provide unlimited prompt revisions with zero additional fees.",
        },
      ],
    },
    "247-coverage": {
      badge: "Global Operations",
      title: "24/7 Global Time-Zone Coverage",
      description:
        "Operating around the clock across North America, Europe, and Asia to deliver overnight turnarounds for busy photography studios.",
      icon: "fa-solid fa-clock",
      sections: [
        {
          title: "Follow-the-Sun Workflow",
          content:
            "Shoot today, upload in the evening, and receive your fully edited, polished gallery before your morning client meetings.",
        },
        {
          title: "Dedicated Account Managers",
          content:
            "Always have a direct point of contact for urgent requests, volume spikes, and customized production instructions.",
        },
      ],
    },
    pricing: {
      badge: "Transparent Rates",
      title: "Cost-Effective, Scalable Volume Pricing",
      description:
        "High-end editing without agency overhead. Save up to 50% compared to in-house editing costs with predictable per-image or dedicated editor models.",
      icon: "fa-solid fa-tags",
      sections: [
        {
          title: "Per-Image Tiered Volume Rates",
          content:
            "Pay only for what you edit. Real estate HDR from $0.80/image, handcrafted clipping paths from $0.45/image, portrait retouching from $1.50/image.",
        },
        {
          title: "Dedicated Full-Time Editor (FTE) Retainer",
          content:
            "Hire dedicated Adobe experts working exclusively for your studio on a monthly subscription with guaranteed output quotas.",
        },
      ],
    },
    benefits: {
      badge: "Partner Value",
      title: "Why Outsource Image Editing to One Nine",
      description:
        "Unlock agility, increase studio shooting capacity, and dramatically lower fixed operating costs.",
      icon: "fa-solid fa-gem",
      sections: [
        {
          title: "Focus on High-Value Client Shooting",
          content:
            "Photographers spend 60% of their time behind screens editing. Free up your schedule to shoot more weddings, homes, and campaigns.",
        },
        {
          title: "Scale Instantly During Peak Seasons",
          content:
            "Easily absorb seasonal volume spikes in spring real estate or fall wedding peaks without hiring permanent overhead staff.",
        },
      ],
    },
    "turnaround-time": {
      badge: "Speed & Reliability",
      title: "Rapid Delivery & Strict SLA Turnaround Times",
      description:
        "Standard 12 to 24-hour turnaround with express rush delivery available for urgent publishing deadlines.",
      icon: "fa-solid fa-bolt",
      sections: [
        {
          title: "Overnight Delivery Guarantee",
          content:
            "98.7% of all real estate and product clipping batches are delivered within 12 hours of raw file receipt.",
        },
        {
          title: "Express 6-Hour Rush Capability",
          content:
            "Urgent press releases or breaking MLS listings can be fast-tracked through our priority queue.",
        },
      ],
    },
    "compliant-software": {
      badge: "Software Integrity",
      title: "100% Genuine Licensed Adobe Software Compliance",
      description:
        "Operating exclusively with certified Adobe Creative Cloud enterprise licenses, guaranteeing software legality and state-of-the-art tooling.",
      icon: "fa-solid fa-certificate",
      sections: [
        {
          title: "Zero Piracy Guarantee",
          content:
            "We maintain strict enterprise software compliance, protecting your brand from third-party copyright and licensing liabilities.",
        },
        {
          title: "Latest Photoshop & Lightroom AI Features",
          content:
            "We harness the newest neural filters, generative fill expansions, and advanced camera RAW profiles.",
        },
      ],
    },
    "adobe-specialized-artists": {
      badge: "Expert Talent",
      title: "Certified Adobe Specialized Artists",
      description:
        "Our team consists of full-time retouching professionals with degrees in fine arts and extensive post-production training.",
      icon: "fa-solid fa-user-graduate",
      sections: [
        {
          title: "Continuous Professional Training",
          content:
            "All retouchers undergo continuous training in high-end frequency separation, composite lighting harmonization, and color theory.",
        },
        {
          title: "Domain-Specific Teams",
          content:
            "Specialized real estate editors focus strictly on architectural imaging, while portrait artists focus solely on skin and beauty aesthetics.",
        },
      ],
    },
    sitemap: {
      badge: "Navigation",
      title: "One Nine Sitemap",
      description: "Quick navigation index across all services, resources, and company pages.",
      icon: "fa-solid fa-sitemap",
      sections: [],
    },
    glossary: {
      badge: "Reference",
      title: "Photo Editing & Retouching Glossary",
      description:
        "Comprehensive definitions of industry terms including HDR, Frequency Separation, Clipping Path, Alpha Masking, and Focus Stacking.",
      icon: "fa-solid fa-book",
      sections: [
        {
          title: "Clipping Path",
          content:
            "A closed vector path created using Photoshop's Pen Tool to isolate a subject from its original background with sharp, clean edges.",
        },
        {
          title: "Frequency Separation",
          content:
            "A high-end retouching technique that separates high-frequency texture (pores, hairs) from low-frequency color and tone, allowing independent editing.",
        },
        {
          title: "HDR (High Dynamic Range) Blending",
          content:
            "The process of combining multiple bracketed exposures into a single image to capture the full spectrum of highlights and shadows in high-contrast scenes.",
        },
      ],
    },
    "privacy-policy": {
      badge: "Legal & Privacy",
      title: "Privacy & Data Protection Policy",
      description:
        "How One Nine collects, stores, and protects personal information and visual digital assets.",
      icon: "fa-solid fa-lock",
      sections: [
        {
          title: "Information We Collect",
          content:
            "We collect contact information (name, email, phone number) and visual assets solely for the purpose of fulfilling your image editing requests.",
        },
        {
          title: "No Third-Party Sharing",
          content:
            "We never sell, rent, or distribute your contact details or uploaded photographs to any third-party advertisers or external organizations.",
        },
      ],
    },
    accessories: {
      badge: "Equipment & Tips",
      title: "Recommended Photography Accessories & Studio Gear",
      description:
        "Curated recommendations on color calibration cards, lighting modifiers, tripod heads, and tethering cables to optimize shooting for post-production.",
      icon: "fa-solid fa-camera",
      sections: [
        {
          title: "Color Calibration Cards (X-Rite / Datacolor)",
          content:
            "Including a ColorChecker in your first shoot frame enables our Lightroom technicians to apply automated, mathematically precise white balance corrections.",
        },
        {
          title: "Polarizing Filters for Jewelry & Automotive",
          content:
            "Circular polarizers eliminate specular flare on car windshields and jewelry glass, preserving rich underlying textures.",
        },
      ],
    },
  };

  const baseConfig = contentConfig[pageType] || contentConfig.security;

  // Extract dynamic sections (supporting sections, qa_sections, policy_sections, protocols, pricing_tiers, sla_tiers)
  const dynamicSectionsObj = dynamicPage?.sections?.find(
    (s: any) =>
      s.type === "qa_sections" ||
      s.type === "policy_sections" ||
      s.type === "protocols" ||
      s.type === "sections"
  );
  const pricingTiersObj = dynamicPage?.sections?.find(
    (s: any) => s.type === "pricing_tiers"
  );
  const slaTiersObj = dynamicPage?.sections?.find(
    (s: any) => s.type === "sla_tiers"
  );
  const legacyPolicy = dynamicPage?.sections?.find(
    (s: any) => s.type === "policy_text"
  )?.content;

  const resolvedSections =
    dynamicSectionsObj?.items && dynamicSectionsObj.items.length > 0
      ? dynamicSectionsObj.items
      : legacyPolicy
      ? [{ title: "Privacy Statement", content: legacyPolicy, icon: "fa-solid fa-lock" }]
      : baseConfig.sections;

  const resolvedPricingTiers: any[] | null =
    pricingTiersObj?.tiers && Array.isArray(pricingTiersObj.tiers) && pricingTiersObj.tiers.length > 0
      ? pricingTiersObj.tiers
      : null;

  const resolvedSlaTiers: any[] | null =
    slaTiersObj?.items && Array.isArray(slaTiersObj.items) && slaTiersObj.items.length > 0
      ? slaTiersObj.items
      : null;

  const ctaObj = dynamicPage?.sections?.find((s: any) => s.type === "cta");

  // Stages for Quality page
  const stagesObj = dynamicPage?.sections?.find((s: any) => s.type === "stages");
  const defaultStages = [
    {
      stage: "Stage 1",
      title: "Precision Post-Production",
      desc: "Primary edit by specialized Adobe certified artists.",
      icon: "fa-solid fa-wand-magic-sparkles",
    },
    {
      stage: "Stage 2",
      title: "Peer Review Audit",
      desc: "Senior supervisor checks color calibration and edge masking.",
      icon: "fa-solid fa-magnifying-glass-chart",
    },
    {
      stage: "Stage 3",
      title: "Final QC Release",
      desc: "Format, metadata, and pixel resolution verified before delivery.",
      icon: "fa-solid fa-certificate",
    },
  ];
  const resolvedStages =
    stagesObj?.items && stagesObj.items.length > 0
      ? stagesObj.items
      : pageType === "quality"
      ? defaultStages
      : null;

  const resolvedHeroIcon =
    dynamicPage?.hero?.icon ||
    (dynamicPage?.hero?.image && dynamicPage.hero.image.includes("fa-")
      ? dynamicPage.hero.image
      : baseConfig.icon);

  const current = {
    ...baseConfig,
    title: dynamicPage?.hero?.title || dynamicPage?.title || baseConfig.title,
    description: dynamicPage?.hero?.tagline || dynamicPage?.hero?.subtitle || baseConfig.description,
    badge: dynamicPage?.hero?.badge || baseConfig.badge,
    icon: resolvedHeroIcon,
    sections: resolvedSections,
  };

  return (
    <div className="feature-page-inner">
      {/* 1. HERO BANNER */}
      <section
        className="spe-inner-banner py-12 md:py-16 bg-[#f1f5f4] border-b border-gray-200"
        style={{
          backgroundImage: "url('/images/banner-bg.webp')",
          backgroundPosition: "center right",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row">
            <div className="col-lg-8">
              <div className="banner-title-block mb-3">
                <div className="banner-badge-attractive">
                  <span className="banner-badge-dot"></span>
                  <i className={current.icon}></i>
                  <span>{current.badge}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-2">
                  {current.title}
                </h1>
                <p className="text-base md:text-lg text-gray-600 mt-2 max-w-2xl leading-relaxed">
                  {current.description}
                </p>
              </div>
              <ul className="flex items-center gap-2 text-sm text-gray-600 mt-3 list-none p-0 flex-wrap">
                <li>
                  <Link href="/" className="text-[#fd5d0a] hover:underline font-medium">
                    Home
                  </Link>
                </li>
                <li className="text-gray-400">&gt;</li>
                <li className="text-gray-800 font-semibold">{current.title}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUALITY PROCESS STAGES (If Quality Page) */}
      {resolvedStages && resolvedStages.length > 0 && (
        <section className="pt-12 pb-6 bg-[#fbfcfd] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="w-full">
              <div className="text-center mb-8">
                <span className="text-xs uppercase font-extrabold tracking-wider text-[#ff5b0a] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                  Verification Protocol
                </span>
                <h2 className="text-2xl font-black text-gray-900 mt-2">
                  Our 3-Stage Inspection Pipeline
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {resolvedStages.map((stg: any, sIdx: number) => (
                  <div
                    key={sIdx}
                    className={`p-6 rounded-3xl border shadow-sm transition-all hover:shadow-md ${
                      sIdx === 0
                        ? "bg-orange-50/60 border-orange-200"
                        : sIdx === 1
                        ? "bg-blue-50/60 border-blue-200"
                        : "bg-purple-50/60 border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-lg ${
                          sIdx === 0
                            ? "bg-[#ff5b0a] text-white"
                            : sIdx === 1
                            ? "bg-[#1265E8] text-white"
                            : "bg-[#713CFF] text-white"
                        }`}
                      >
                        {stg.stage || `Stage 0${sIdx + 1}`}
                      </span>
                      <i
                        className={`${
                          stg.icon ||
                          (sIdx === 0
                            ? "fa-solid fa-wand-magic-sparkles"
                            : sIdx === 1
                            ? "fa-solid fa-magnifying-glass-chart"
                            : "fa-solid fa-certificate")
                        } ${
                          sIdx === 0
                            ? "text-orange-500"
                            : sIdx === 1
                            ? "text-blue-500"
                            : "text-[#713CFF]"
                        } text-lg`}
                      ></i>
                    </div>
                    <h3 className="text-base font-black text-gray-900 mb-2">
                      {stg.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {stg.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. MAIN CONTENT BODY */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {pageType === "sitemap" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Main Services */}
              <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
                <h3 className="text-lg font-bold text-[#07152F] border-b pb-3 mb-4">
                  Services
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><Link href="/services" className="hover:text-[#1265E8]">All Services Hub</Link></li>
                  <li><Link href="/real-estate" className="hover:text-[#1265E8]">Real Estate Photo Editing</Link></li>
                  <li><Link href="/portrait" className="hover:text-[#1265E8]">Portrait & Beauty Retouching</Link></li>
                  <li><Link href="/image-clipping" className="hover:text-[#1265E8]">Image Clipping & Masking</Link></li>
                  <li><Link href="/fashion" className="hover:text-[#1265E8]">Fashion & Ghost Mannequin</Link></li>
                  <li><Link href="/jewelry" className="hover:text-[#1265E8]">Jewelry Photo Retouching</Link></li>
                  <li><Link href="/photoshop-services" className="hover:text-[#1265E8]">Photoshop Creative Services</Link></li>
                  <li><Link href="/lightroom-services" className="hover:text-[#1265E8]">Lightroom Batch Processing</Link></li>
                  <li><Link href="/photo-restoration" className="hover:text-[#1265E8]">Photo Restoration & Repair</Link></li>
                  <li><Link href="/image-manipulation/ecommerce-image-editing" className="hover:text-[#1265E8]">E-Commerce Image Editing</Link></li>
                </ul>
              </div>

              {/* Portfolio & Specialties */}
              <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
                <h3 className="text-lg font-bold text-[#07152F] border-b pb-3 mb-4">
                  Portfolio &amp; Specialties
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><Link href="/sample-images" className="hover:text-[#1265E8]">Sample Images Gallery</Link></li>
                  <li><Link href="/real-estate/floor-plans" className="hover:text-[#1265E8]">2D &amp; 3D Floor Plans</Link></li>
                  <li><Link href="/real-estate/day-to-dusk-conversion" className="hover:text-[#1265E8]">Day to Dusk Virtual Twilight</Link></li>
                  <li><Link href="/image-clipping/background-removal-services" className="hover:text-[#1265E8]">Background Removal Services</Link></li>
                  <li><Link href="/wedding-photo-post-processing" className="hover:text-[#1265E8]">Wedding Photo Post Processing</Link></li>
                </ul>
              </div>

              {/* Company & Legal */}
              <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-200">
                <h3 className="text-lg font-bold text-[#07152F] border-b pb-3 mb-4">
                  Company & Security
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><Link href="/about-us" className="hover:text-[#1265E8]">About One Nine</Link></li>
                  <li><Link href="/contact-us" className="hover:text-[#1265E8]">Contact Us</Link></li>
                  <li><Link href="/security" className="hover:text-[#1265E8]">Security & NDA Policy</Link></li>
                  <li><Link href="/quality" className="hover:text-[#1265E8]">Quality Assurance</Link></li>
                  <li><Link href="/pricing" className="hover:text-[#1265E8]">Pricing Overview</Link></li>
                  <li><Link href="/benefits" className="hover:text-[#1265E8]">Outsourcing Benefits</Link></li>
                  <li><Link href="/privacy-policy" className="hover:text-[#1265E8]">Privacy Policy</Link></li>
                  <li><Link href="/glossary" className="hover:text-[#1265E8]">Editing Glossary</Link></li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {resolvedPricingTiers && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {resolvedPricingTiers.map((tier: any, tIdx: number) => (
                    <div
                      key={tIdx}
                      className="bg-[#f8f9fa] p-6 rounded-3xl border border-gray-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200 text-[#1265E8] flex items-center justify-center text-lg mb-4">
                          <i className={tier.icon || "fa-solid fa-tag"}></i>
                        </div>
                        <h3 className="text-lg font-bold text-[#07152F] mb-2">
                          {tier.name}
                        </h3>
                        <div className="text-xl font-black text-emerald-600 mb-2">
                          {tier.price}
                        </div>
                        {tier.description && (
                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {tier.description}
                          </p>
                        )}
                      </div>
                      <div className="pt-3 border-t border-gray-200/80 flex items-center justify-between text-xs font-semibold text-gray-600">
                        <span className="inline-flex items-center gap-1.5">
                          <i className="fa-regular fa-clock text-[#1265E8]"></i>
                          <span>{tier.turnaround || "12-24 Hours"}</span>
                        </span>
                        <Link href="/contact-us" className="text-[#1265E8] hover:underline font-bold">
                          Quote &rarr;
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {resolvedSlaTiers && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {resolvedSlaTiers.map((sla: any, sIdx: number) => (
                    <div
                      key={sIdx}
                      className="bg-[#f8f9fa] p-6 rounded-3xl border border-gray-200 shadow-xs hover:border-blue-300 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#1265E8] border border-blue-200">
                          {sla.badge || "SLA Tier"}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-[#1265E8] flex items-center justify-center text-sm">
                          <i className={sla.icon || "fa-solid fa-clock"}></i>
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#07152F] mb-2">
                        {sla.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-0">
                        {sla.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {current.sections.map((sec: any, idx: number) => (
                <div key={idx} className="bg-[#f8f9fa] p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-gray-300 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200 text-[#1265E8] flex items-center justify-center text-lg shrink-0 mt-0.5">
                      <i className={sec.icon || current.icon || "fa-solid fa-circle-check"}></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-[#07152F] mb-3">
                        {sec.title}
                      </h3>
                      <p className="text-gray-700 text-base leading-relaxed mb-0">
                        {sec.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. CTA */}
      <section className="section cta-section py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto cta-card-attractive p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C8F8]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1265E8]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-[#00C8F8] text-xs font-bold uppercase tracking-widest px-3 py-1 bg-[rgba(0,200,248,0.1)] rounded-full border border-[rgba(0,200,248,0.2)] mb-4">
                <i className={ctaObj?.badgeIcon || "fa-solid fa-sparkles"}></i>
                <span>{ctaObj?.badge || "Enterprise Standards"}</span>
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                {ctaObj?.title || "Experience the One Nine Standard of Excellence"}
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                {ctaObj?.description || "Send us your trial test images today for an obligation-free pilot and custom quote."}
              </p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <Link
                  href={ctaObj?.buttonLink || "/contact-us"}
                  className="btn-brand-primary px-8 py-3.5 rounded-full font-semibold text-base shadow-xl inline-flex items-center gap-2"
                >
                  {ctaObj?.buttonText || "Get Started with Free Sample"}
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
                <Link
                  href={ctaObj?.secondaryButtonLink || "/sample-images"}
                  className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3.5 rounded-full font-semibold text-base transition-all inline-flex items-center gap-2"
                >
                  {ctaObj?.secondaryButtonText || "View Sample Gallery"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
