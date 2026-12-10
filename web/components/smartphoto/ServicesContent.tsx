"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageContent, ServiceCategory } from "@/types/content";
import { getPageContent, getServices } from "@/lib/api/content";
import { ImageComparisonSlider } from "./ImageComparisonSlider";
import { BrandLoader } from "@/components/ui/BrandLoader";
import { PageCTA } from "./PageCTA";
import { normalizeFaIcon } from "@/lib/icons";

interface ServicesContentProps {
  initialServices?: ServiceCategory[];
  initialPage?: PageContent | null;
}

export const ServicesContent: React.FC<ServicesContentProps> = ({ initialServices, initialPage }) => {
  const [services, setServices] = useState<ServiceCategory[]>(initialServices || []);
  const [pageData, setPageData] = useState<PageContent | null>(initialPage || null);
  const [loading, setLoading] = useState(!initialServices || initialServices.length === 0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchServices = () => {
      getServices()
        .then((data) => {
          if (isMounted && data && data.length > 0) setServices(data);
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    };

    const fetchPage = () => {
      getPageContent("services")
        .then((data) => {
          if (isMounted && data) setPageData(data);
        })
        .catch(() => {});
    };

    if (!initialServices || initialServices.length === 0) {
      setLoading(true);
      fetchServices();
    } else {
      setLoading(false);
    }

    if (!initialPage) {
      fetchPage();
    }

    const handleUpdate = (e: any) => {
      if (!e.detail || e.detail.type === "services" || e.detail.scope === "services") {
        fetchServices();
      }
      if (!e.detail || e.detail.scope === "pages") {
        fetchPage();
      }
    };

    window.addEventListener("lirisha_cms_update", handleUpdate);
    window.addEventListener("storage", fetchServices);

    return () => {
      isMounted = false;
      window.removeEventListener("lirisha_cms_update", handleUpdate);
      window.removeEventListener("storage", fetchServices);
    };
  }, [initialServices, initialPage]);

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.id === selectedCategory || s.slug === selectedCategory);


  const categories = [
    { id: "all", label: "All Services" },
    ...services.map((s) => ({ id: s.id, label: s.name })),
  ];

  const defaultServiceFaqs = [
    {
      q: "What is your typical turnaround time for bulk image editing projects?",
      a: "Our standard turnaround time is 12 to 24 hours for most real estate, clipping path, and portrait batches. For high-volume projects or complex jewelry macro retouching, turnaround is 24 to 48 hours. We also offer express 6-12 hour rush delivery options upon request.",
    },
    {
      q: "Do you offer a free sample or trial before committing to a contract?",
      a: "Yes! We provide a 100% free pilot/trial test for up to 3-5 images with zero obligations. This allows you to evaluate our quality, accuracy, and adherence to your custom styling specifications before scaling up.",
    },
    {
      q: "How do we securely upload and transfer large RAW or PSD files?",
      a: "We support high-speed secure FTP / SFTP transfers, Dropbox, Google Drive, OneDrive, WeTransfer, and custom API integration with your existing digital asset management (DAM) systems. All transfers are protected by 256-bit SSL encryption.",
    },
    {
      q: "What file formats do you accept and deliver?",
      a: "We accept all major RAW formats (CR2, CR3, NEF, ARW, DNG), TIFF, PSD, PSB, PNG, and JPEG. Deliverables can be exported to your exact requirements: layered PSDs with clipping paths intact, transparent PNGs, MLS-ready web JPEGs, or high-res CMYK print TIFFs.",
    },
    {
      q: "How do you maintain consistent quality across thousands of images?",
      a: "We employ a strict multi-tier Quality Assurance (QA) workflow. Every edited file is independently inspected by a senior quality controller against your project brief and brand guidelines before final export and client dispatch.",
    },
  ];

  const heroBadge = pageData?.hero?.badge || "Professional Image Editing";
  const heroIcon = pageData?.hero?.icon || "";
  const heroTitle = pageData?.hero?.title || "Image Editing Services";
  const heroTagline =
    pageData?.hero?.tagline ||
    "Enterprise-grade photo editing, retouching, clipping, and restoration solutions delivered by Adobe-certified specialists with human-in-the-loop precision.";
  const heroImage = pageData?.hero?.image || "/images/banner-bg.webp";

  const statsSec = pageData?.sections?.find((s: any) => s.type === "stats");
  const statsList: { value: string; label: string; icon?: string }[] =
    statsSec?.items && Array.isArray(statsSec.items) && statsSec.items.length > 0
      ? statsSec.items
      : [
          { value: "13+", label: "Years Experience" },
          { value: "5M+", label: "Images Edited" },
          { value: "12-24h", label: "Average Turnaround" },
          { value: "99.4%", label: "Quality Satisfaction" },
        ];

  const workflowSec = pageData?.sections?.find((s: any) => s.type === "workflow");
  const workflowBadge = workflowSec?.badge || "Simple & Transparent";
  const workflowHeading = workflowSec?.heading || "How We Work with Our Clients";
  const workflowSubheading =
    workflowSec?.subheading ||
    "From free trial pilots to ongoing dedicated team setups, our workflow is designed for frictionless communication and reliable delivery.";
  const workflowSteps: { num: string; title: string; desc: string }[] =
    workflowSec?.items && Array.isArray(workflowSec.items) && workflowSec.items.length > 0
      ? workflowSec.items
      : [
          { num: "01", title: "1. Send Files & Brief", desc: "Upload your raw images and guidelines via our secure FTP, Dropbox, Drive, or API with your desired specifications." },
          { num: "02", title: "2. Free Trial / Pilot", desc: "We edit a sample batch to calibrate against your lighting, color palette, and styling preferences for approval." },
          { num: "03", title: "3. Scaled Production", desc: "Our Adobe specialists process your bulk orders in structured shifts, supported by automated workflow routing." },
          { num: "04", title: "4. QA & Fast Delivery", desc: "Senior QA controllers review all deliverables before dispatching web-ready and print-ready files within 12-24 hours." },
        ];

  const advantageSec = pageData?.sections?.find((s: any) => s.type === "advantages");
  const advantageHeading = advantageSec?.heading || "The One Nine Advantage";
  const advantageSubheading =
    advantageSec?.subheading ||
    "Enterprise standards engineered to protect your intellectual property, guarantee SLA adherence, and deliver exceptional aesthetic value.";
  const advantagePillars: { num: string; title: string; link: string; icon: string }[] =
    advantageSec?.items && Array.isArray(advantageSec.items) && advantageSec.items.length > 0
      ? advantageSec.items
      : [
          { num: "01", title: "ISO Security & NDA Protection", link: "/security", icon: "fa-solid fa-shield-halved" },
          { num: "02", title: "2-Tier Quality Control", link: "/quality", icon: "fa-solid fa-circle-check" },
          { num: "03", title: "Transparent Volume Pricing", link: "/pricing", icon: "fa-solid fa-tags" },
          { num: "04", title: "24/7 Global Time-Zone Coverage", link: "/benefits", icon: "fa-solid fa-bolt" },
        ];

  const faqSec = pageData?.sections?.find((s: any) => s.type === "faqs");
  const faqHeading = faqSec?.heading || "Frequently Asked Questions";
  const faqSubheading =
    faqSec?.subheading || "Everything you need to know about partnering with our photo editing studio.";
  const serviceFaqs: { q: string; a: string }[] =
    faqSec?.items && Array.isArray(faqSec.items) && faqSec.items.length > 0
      ? faqSec.items
      : defaultServiceFaqs;

  const ctaSec = pageData?.sections?.find((s: any) => s.type === "cta");
  const ctaBadge = ctaSec?.badge || "Partner With One Nine";
  const ctaHeading = ctaSec?.heading || "Ready to Accelerate Your Image Editing Workflow?";
  const ctaText =
    ctaSec?.text ||
    "Send us your sample images today for a free test edit and custom volume price quote within 12-24 hours.";
  const ctaBtnText = ctaSec?.buttonText || "Get a Free Quote & Trial";
  const ctaBtnLink = ctaSec?.buttonLink || "/contact-us";
  const ctaBtnIcon = ctaSec?.icon || "fa-solid fa-arrow-right";
  const ctaSecondaryText = ctaSec?.secondaryText || "View Sample Gallery";
  const ctaSecondaryLink = ctaSec?.secondaryLink || "/sample-images";

  if (loading && services.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-white">
        <BrandLoader
          size="lg"
          message="Loading Services Catalog..."
          subMessage="Fetching editing solutions from database"
        />
      </div>
    );
  }

  return (
    <div className="services-page-inner bg-white">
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
                {heroIcon ? (
                  <i className={`${heroIcon} text-[#331638] text-xs`}></i>
                ) : (
                  <span className="banner-badge-dot"></span>
                )}
                <span>{heroBadge}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-[#1B0B1E] leading-tight mb-3">
                {heroTitle}
              </h1>
              <p className="text-base md:text-lg text-[#5C4D61] mt-2 max-w-2xl leading-relaxed">
                {heroTagline}
              </p>
            </div>
            <ul className="flex items-center gap-2 text-sm text-[#5C4D61] mt-4 list-none p-0 flex-wrap">
              <li>
                <Link href="/" className="text-[#331638] hover:underline font-semibold">
                  Home
                </Link>
              </li>
              <li className="text-[#A692AC]">&gt;</li>
              <li className="text-[#1B0B1E] font-semibold">Services</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <div className="py-8 bg-white border-b border-[#E5DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            {statsList.map((stat, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-2xl bg-[#FAF8FB] border border-[#E5DCE8] flex flex-col items-center justify-center"
              >
                <div className={`text-2xl sm:text-3xl font-extrabold flex items-center justify-center gap-2 tabular-nums ${sIdx % 2 === 0 ? "text-[#331638]" : "text-[#1B0B1E]"}`}>
                  {stat.icon && <i className={`${stat.icon} text-lg text-[#331638]`}></i>}
                  <span>{stat.value}</span>
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#5C4D61] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CATEGORY FILTER TABS */}
      <section className="py-5 bg-white/95 border-b border-[#E5DCE8] sticky top-[76px] z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start lg:justify-center overflow-x-auto lg:flex-wrap gap-2 scrollbar-none pb-1 lg:pb-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-[#331638] text-white shadow-md shadow-[#331638]/20"
                      : "bg-[#FAF8FB] text-[#5C4D61] hover:bg-[#F7F1F8] hover:text-[#331638] border border-[#E5DCE8]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MAIN SERVICES GRID */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0B1E] mb-4">
              Comprehensive Post-Production Capabilities
            </h2>
            <p className="text-base text-[#5C4D61] leading-relaxed">
              Whether you require high-speed clipping paths for 5,000 product SKUs, delicate high-end portrait retouching, or multi-exposure real estate HDR enhancements, our dedicated production teams are structured to scale with your demand.
            </p>
          </div>

          <div className="space-y-12">
            {filteredServices.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="bg-[#FAF8FB] rounded-3xl p-6 md:p-10 border border-[#E5DCE8] shadow-xs hover:shadow-[0_20px_50px_-15px_rgba(51,22,56,0.14)] hover:border-[#331638]/35 transition-all"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left/Right Text Column */}
                    <div className={`lg:col-span-6 ${isEven ? "" : "lg:order-2"}`}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-10 h-10 rounded-xl bg-[#F3E8F6] border border-[#DFC7E5] text-[#331638] flex items-center justify-center text-lg">
                          <i className={service.iconClass}></i>
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#331638]">
                          {service.turnaroundTime} Delivery
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-extrabold text-[#1B0B1E] mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#5C4D61] mb-4">
                        {service.tagline}
                      </p>
                      <p className="text-[#5C4D61] text-sm md:text-base leading-relaxed mb-6">
                        {service.fullDesc}
                      </p>

                      {/* Key Features List */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B5B70] mb-3">
                          Key Capabilities &amp; Deliverables:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.keyBenefits.map((benefit, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-[#1B0B1E]">
                              <i className="fa-solid fa-circle-check text-[#331638] mt-1 text-xs shrink-0"></i>
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sub-Services Tags */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B5B70] mb-2">
                          Included Sub-Services:
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {service.subServices.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.link}
                              className="inline-block bg-white text-[#5C4D61] hover:text-[#331638] hover:border-[#331638]/40 border border-[#E5DCE8] text-xs px-2.5 py-1 rounded-md transition-colors font-medium"
                            >
                              {sub.name} &rarr;
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Action CTA */}
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/${service.slug}`}
                          className="btn-brand-primary font-medium px-5 py-2.5 rounded-full text-sm inline-flex items-center gap-2"
                        >
                          Explore {service.name}
                          <i className="fa-solid fa-arrow-right text-xs"></i>
                        </Link>
                        <Link
                          href="/contact-us"
                          className="btn-brand-secondary font-medium px-5 py-2.5 rounded-full text-sm inline-flex items-center gap-2"
                        >
                          Request Free Quote
                        </Link>
                      </div>
                    </div>

                    {/* Interactive Before/After Column */}
                    <div className={`lg:col-span-6 ${isEven ? "" : "lg:order-1"}`}>
                      <div className="bg-white p-3 md:p-4 rounded-2xl border border-[#E5DCE8] shadow-inner flex flex-col items-center">
                        <div className="w-full max-w-[500px]">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP WORKFLOW PROCESS */}
      <section className="py-16 lg:py-20 bg-[#160819] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#331638]/45 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#E9D5FF] text-xs font-bold uppercase tracking-widest mb-3">
              {workflowBadge}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-1 text-white">
              {workflowHeading}
            </h2>
            <p className="text-[#D7C8DB] text-sm md:text-base mt-2">
              {workflowSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((st, idx) => (
              <div key={idx} className="bg-white/[0.05] border border-white/10 hover:border-[#D8B4FE]/40 p-6 rounded-2xl relative transition-all">
                <div className="text-3xl font-extrabold text-[#D8B4FE]/60 font-mono mb-3">
                  {st.num || String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{st.title}</h3>
                <p className="text-[#D7C8DB] text-xs leading-relaxed !mb-0">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY OUTSOURCE TO ONE NINE (4 PILLARS) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0B1E] mb-2">
              {advantageHeading}
            </h2>
            <p className="text-[#5C4D61] text-sm md:text-base">
              {advantageSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {advantagePillars.map((pil, idx) => (
              <Link
                key={idx}
                href={pil.link || "/benefits"}
                className="group industrial-card bg-[#FAF8FB] hover:bg-white rounded-2xl p-6 border border-[#E2DAE6] hover:border-[#331638]/55 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(51,22,56,0.18)] transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="industrial-icon-socket w-12 h-12 rounded-xl bg-white border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:border-[#331638] group-hover:text-white flex items-center justify-center text-xl shadow-sm transition-all duration-200 shrink-0">
                    <i className={`${normalizeFaIcon(pil.icon)} text-[#331638] group-hover:text-white transition-colors`}></i>
                  </div>
                  <span className="text-xs font-extrabold font-mono text-[#331638] bg-[#F4EFF6] border border-[#DFC7E5] px-2.5 py-1 rounded-lg">
                    {pil.num || String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1B0B1E] group-hover:text-[#331638] transition-colors mb-1.5">
                    {pil.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#331638]">
                    <span>Learn More</span>
                    <i className="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-16 bg-[#FAF8FB] border-t border-[#E5DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0B1E] mb-2">
              {faqHeading}
            </h2>
            <p className="text-[#5C4D61] text-sm md:text-base">
              {faqSubheading}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl border overflow-hidden shadow-xs transition-all ${
                    isOpen ? "border-[#331638]/40 shadow-md" : "border-[#E5DCE8]"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 font-bold text-[#1B0B1E] flex justify-between items-center gap-4 focus:outline-none hover:text-[#331638]"
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-sm transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-[#331638]" : "text-[#A692AC]"
                      }`}
                    ></i>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#5C4D61] leading-relaxed border-t border-[#E5DCE8]/70 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. UNIFIED PROFESSIONAL CTA */}
      <PageCTA
        badge={ctaBadge}
        badgeIcon="fa-solid fa-wand-magic-sparkles"
        title={ctaHeading}
        description={ctaText}
        buttonText={ctaBtnText}
        buttonLink={ctaBtnLink}
        buttonIcon={ctaBtnIcon}
        secondaryButtonText={ctaSecondaryText}
        secondaryButtonLink={ctaSecondaryLink}
      />
    </div>
  );
};
