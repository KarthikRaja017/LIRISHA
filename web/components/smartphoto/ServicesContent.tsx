"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageContent, ServiceCategory } from "@/types/content";
import { getPageContent, getServices } from "@/lib/api/content";
import { ImageComparisonSlider } from "./ImageComparisonSlider";
import { BrandLoader } from "@/components/ui/BrandLoader";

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
    <div className="services-page-inner">
      {/* 1. HERO BANNER */}
      <section
        className="spe-inner-banner py-12 md:py-16 bg-[#f1f5f4] border-b border-gray-200"
        style={{
          backgroundImage: `url('${heroImage}')`,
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
                  {heroIcon ? (
                    <i className={`${heroIcon} text-[#1265E8] text-xs`}></i>
                  ) : (
                    <span className="banner-badge-dot"></span>
                  )}
                  <span>{heroBadge}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-2">
                  {heroTitle}
                </h1>
                <p className="text-base md:text-lg text-gray-600 mt-2 max-w-2xl leading-relaxed">
                  {heroTagline}
                </p>
              </div>
              <ul className="flex items-center gap-2 text-sm text-gray-600 mt-3 list-none p-0 flex-wrap">
                <li>
                  <Link href="/" className="text-[#fd5d0a] hover:underline font-medium">
                    Home
                  </Link>
                </li>
                <li className="text-gray-400">&gt;</li>
                <li className="text-gray-800 font-semibold">Services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <div className="section stastic-section py-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row">
            <div className="col-md-12 stastic-counter-row pt-2 flex flex-wrap justify-between items-center text-center">
              {statsList.map((stat, sIdx) => (
                <React.Fragment key={sIdx}>
                  {sIdx > 0 && (
                    <div className="line-seperator hidden md:block">
                      <div className="line"></div>
                    </div>
                  )}
                  <div className="stastic-counter mb-2 flex-1 min-w-[140px]">
                    <div className={`stastic-head text-3xl font-bold flex items-center justify-center gap-2 ${sIdx % 2 === 0 ? "text-[#1265E8]" : "text-[#07152F]"}`}>
                      {stat.icon && <i className={`${stat.icon} text-xl`}></i>}
                      <span>{stat.value}</span>
                    </div>
                    <div className="stastic-desc text-xs uppercase tracking-wider font-semibold text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. CATEGORY FILTER TABS */}
      <section className="py-8 bg-[#f8f9fa] border-b border-gray-200 sticky top-[76px] z-20 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center flex-wrap gap-2 md:gap-3">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "bg-[#1265E8] text-white shadow-md shadow-blue-500/20"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#07152F] mb-4">
              Comprehensive Post-Production Capabilities
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Whether you require high-speed clipping paths for 5,000 product SKUs, delicate high-end portrait retouching, or multi-exposure real estate HDR enhancements, our dedicated production teams are structured to scale with your demand.
            </p>
          </div>

          <div className="space-y-16">
            {filteredServices.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="bg-[#fafafa] rounded-3xl p-6 md:p-10 border border-gray-200 shadow-sm transition-all hover:shadow-md"
                >
                  <div className={`row items-center ${isEven ? "" : "flex-row-reverse"}`}>
                    {/* Left/Right Text Column */}
                    <div className="w-full col-lg-6 mb-8 lg:mb-0">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-10 h-10 rounded-xl bg-blue-100 text-[#1265E8] flex items-center justify-center text-lg">
                          <i className={service.iconClass}></i>
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1265E8]">
                          {service.turnaroundTime} Delivery
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold text-[#07152F] mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm font-semibold text-gray-500 mb-4">
                        {service.tagline}
                      </p>
                      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                        {service.fullDesc}
                      </p>

                      {/* Key Features List */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                          Key Capabilities & Deliverables:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.keyBenefits.map((benefit, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                              <i className="fa-solid fa-circle-check text-[#1265E8] mt-1 text-xs shrink-0"></i>
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sub-Services Tags */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                          Included Sub-Services:
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {service.subServices.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.link}
                              className="inline-block bg-white text-gray-700 hover:text-[#1265E8] border border-gray-200 text-xs px-2.5 py-1 rounded-md transition-colors"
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

                    {/* Left/Right Interactive Before/After Column */}
                    <div className="w-full col-lg-6">
                      <div className="bg-white p-3 md:p-4 rounded-2xl border border-gray-200 shadow-inner flex flex-col items-center">
                        <div className="w-full max-w-[500px]">
                          <ImageComparisonSlider
                            beforeSrc={service.beforeSrc}
                            afterSrc={service.afterSrc}
                            beforeAlt={service.beforeAlt}
                            afterAlt={service.afterAlt}
                            title={service.name}
                          />
                        </div>
                        <div className="flex justify-between w-full mt-3 text-xs text-gray-500 px-2 font-medium">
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
      <section className="py-16 bg-[#07152F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#1265E8] text-sm font-bold uppercase tracking-widest">
              {workflowBadge}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
              {workflowHeading}
            </h2>
            <p className="text-gray-300 text-sm md:text-base mt-2">
              {workflowSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {workflowSteps.map((st, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl relative">
                <div className="text-4xl font-extrabold text-[#1265E8]/30 mb-2">
                  {st.num || String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{st.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY OUTSOURCE TO SPE (4 PILLARS) */}
      <section className="sec-quality-process py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#07152F] mb-2">
              {advantageHeading}
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              {advantageSubheading}
            </p>
          </div>

          <div className="row">
            <div className="col-12">
              <ul className="quality-process-list mb-4">
                {advantagePillars.map((pil, idx) => (
                  <li key={idx}>
                    <Link href={pil.link || "/benefits"} className="q-process-box">
                      <div className="counter">{pil.num || String(idx + 1).padStart(2, "0")}</div>
                      <i className={`${pil.icon || "fa-solid fa-circle-check"} text-4xl text-[#1265E8] mb-2`}></i>
                      <span>{pil.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-16 bg-[#f8f9fa] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#07152F] mb-2">
              {faqHeading}
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              {faqSubheading}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 font-semibold text-gray-900 flex justify-between items-center focus:outline-none hover:text-[#1265E8]"
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-sm transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1265E8]" : "text-gray-400"
                      }`}
                    ></i>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. HIGH CONVERSION CTA */}
      <section className="section cta-section py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto cta-card-attractive p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C8F8]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1265E8]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="inline-block text-[#00C8F8] text-xs font-bold uppercase tracking-widest px-3 py-1 bg-[rgba(0,200,248,0.1)] rounded-full border border-[rgba(0,200,248,0.2)] mb-4">
                {ctaBadge}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                {ctaHeading}
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                {ctaText}
              </p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <Link
                  href={ctaBtnLink}
                  className="btn-brand-primary px-8 py-3.5 rounded-full font-semibold text-base shadow-xl inline-flex items-center gap-2"
                >
                  {ctaBtnText}
                  <i className={`${ctaBtnIcon} text-xs`}></i>
                </Link>
                <Link
                  href={ctaSecondaryLink}
                  className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3.5 rounded-full font-semibold text-base transition-all inline-flex items-center gap-2"
                >
                  {ctaSecondaryText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
