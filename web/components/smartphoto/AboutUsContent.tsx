"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getPageContent } from "@/lib/api/content";
import { PageContent } from "@/types/content";
import { PageCTA } from "./PageCTA";
import { normalizeFaIcon } from "@/lib/icons";

export const AboutUsContent: React.FC = () => {
  const [pageData, setPageData] = useState<PageContent | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchAbout = () => {
      getPageContent("about-us")
        .then((data) => {
          if (isMounted && data) {
            setPageData(data);
          }
        })
        .catch((err) => {
          console.warn("Could not fetch about-us dynamic page:", err);
        });
    };

    fetchAbout();

    const handleCmsUpdate = (e: any) => {
      if (!e.detail || e.detail.type === "pages") {
        fetchAbout();
      }
    };
    window.addEventListener("lirisha_cms_update", handleCmsUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener("lirisha_cms_update", handleCmsUpdate);
    };
  }, []);

  // 1. Hero Banner Content
  const heroBadge = pageData?.hero?.badge || "About Our Specialists";
  const heroBadgeIcon = normalizeFaIcon(pageData?.hero?.badgeIcon, "fa-solid fa-wand-magic-sparkles");
  const heroTitle = pageData?.hero?.title || "About One Nine Image Editing Specialists";
  const heroTaglineRaw =
    pageData?.hero?.tagline ||
    "One Nine provides professional, AI-assisted image editing and post-production support to businesses that need high-quality work delivered consistently, efficiently, and at scale. We work as an extension of our clients' teams, helping them manage everything from day-to-day editing requirements to large-volume projects with demanding turnaround times.\n\nOur clients include real estate businesses, e-commerce companies, photography studios, marketing agencies, and other organizations that depend on high-quality visual content. Whether the requirement involves a few specialized edits or thousands of images, we provide the people, processes, and technology needed to keep projects moving without compromising on quality.";
  const heroParagraphs = heroTaglineRaw
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const heroImage =
    pageData?.hero?.image || "/images/about/about-banner-540x671.webp";
  const ctaText = pageData?.hero?.ctaText || "Get a Free Quote";
  const ctaLink = pageData?.hero?.ctaLink || "/contact-us";

  // 2. Statistics Section Content
  const defaultStatIcons = [
    "fa-solid fa-trophy",
    "fa-solid fa-clock",
    "fa-solid fa-diagram-project",
    "fa-solid fa-face-smile",
  ];
  const defaultStats = [
    { value: "05+", label: "Awards Rewarded", icon: defaultStatIcons[0] },
    { value: "13+", label: "Years of Experience", icon: defaultStatIcons[1] },
    { value: "1000+", label: "Completed Projects", icon: defaultStatIcons[2] },
    { value: "1300+", label: "Happy Clients", icon: defaultStatIcons[3] },
  ];
  const statsSection = pageData?.sections?.find(
    (s: any) => s.type === "statistics"
  );
  const statsItems =
    statsSection?.items && statsSection.items.length > 0
      ? statsSection.items
      : defaultStats;

  // 3. Automation Section Content
  const automationSection = pageData?.sections?.find(
    (s: any) => s.type === "automation"
  );
  const automationTitle =
    automationSection?.title ||
    "Automation Helps Us Move Faster. Human Expertise Keeps Quality in Focus.";
  const automationImage =
    automationSection?.image || "/images/about/country-info-1000x250.webp";
  const defaultAutomationParagraphs = [
    "At One Nine, technology is part of the workflow, but it does not replace human expertise.",
    "We use AI-assisted tools to speed up repetitive and time-consuming tasks, improve workflow efficiency, and help our teams handle larger volumes of work. However, every project still benefits from the judgment and experience of skilled editors. Our editors review outputs, make refinements where required, and ensure the final images meet the client's specifications and quality expectations.",
    "This Human-in-the-Loop approach gives our clients the benefits of faster processing without relying entirely on automated results. AI helps us work more efficiently; our people make sure the work is right.",
  ];
  const automationParagraphs =
    automationSection?.paragraphs && automationSection.paragraphs.length > 0
      ? automationSection.paragraphs
      : defaultAutomationParagraphs;

  // 4. Scale Section Content
  const scaleSection = pageData?.sections?.find((s: any) => s.type === "scale");
  const scaleTitle =
    scaleSection?.title ||
    "From One-Off Projects to High Volumes. We Scale with You";
  const scaleDescription =
    scaleSection?.description ||
    "From real estate and eCommerce businesses to photography studios, marketing agencies, and other image-driven organizations, we provide flexible editing support built around each client's requirements. Our AI-assisted, Human-in-the-Loop workflow helps speed up repetitive tasks, while experienced editors review, refine, and verify the final output. Whether the requirement is a one-time project or ongoing support, clients receive consistent quality, reliable turnaround, and a workflow that can scale as volumes grow.";
  const scaleImage =
    scaleSection?.image || "/images/about/professionals-1.webp";

  // 5. Why Businesses Choose One Nine Content
  const defaultWhyChooseIcons = [
    "fa-solid fa-bolt",
    "fa-solid fa-award",
    "fa-solid fa-palette",
    "fa-solid fa-users",
    "fa-solid fa-wand-magic-sparkles",
    "fa-solid fa-circle-check",
  ];
  const defaultWhyChooseItems = [
    {
      title: "Faster Project Turnaround",
      description:
        "AI-assisted workflows help reduce repetitive editing time, while human editors review and refine the final output.",
      icon: defaultWhyChooseIcons[0],
    },
    {
      title: "Consistent Quality at Scale",
      description:
        "Defined workflows and human quality checks help maintain consistency across projects, batches, and growing image volumes.",
      icon: defaultWhyChooseIcons[1],
    },
    {
      title: "Support Your Brand Standards",
      description:
        "Our editors work according to your specifications, helping ensure every image reflects your preferred style and brand requirements.",
      icon: defaultWhyChooseIcons[2],
    },
    {
      title: "Overcome Resource Challenges",
      description:
        "Access dedicated editing capacity when workloads increase without the cost and complexity of expanding your in-house team.",
      icon: defaultWhyChooseIcons[3],
    },
    {
      title: "Natural, Accurate Results",
      description:
        "Technology supports the workflow, while experienced editors apply the judgment needed to deliver realistic, polished results.",
      icon: defaultWhyChooseIcons[4],
    },
    {
      title: "Reliable Human Verification",
      description:
        "Every project benefits from human review, helping identify issues, make refinements, and ensure the final output meets expectations.",
      icon: defaultWhyChooseIcons[5],
    },
  ];
  const whyChooseSection = pageData?.sections?.find(
    (s: any) => s.type === "why_choose"
  );
  const whyChooseTitle =
    whyChooseSection?.title || "Why Businesses Choose One Nine";
  const whyChooseDescription =
    whyChooseSection?.description ||
    "Our approach combines experienced editors, AI-assisted workflows, and structured quality checks to help businesses manage image editing requirements more efficiently. With scalable teams, secure processes, licensed software, and flexible support models, we help global clients maintain quality while controlling costs.";
  const whyChooseItems =
    whyChooseSection?.items && whyChooseSection.items.length > 0
      ? whyChooseSection.items
      : defaultWhyChooseItems;

  // 6. Process Cards Section
  const defaultProcessCards = [
    { number: "01", title: "Security", link: "/security", icon: "fa-solid fa-shield-halved" },
    { number: "02", title: "Quality", link: "/quality", icon: "fa-solid fa-certificate" },
    { number: "03", title: "Pricing", link: "/pricing", icon: "fa-solid fa-tags" },
    { number: "04", title: "Benefits", link: "/benefits", icon: "fa-solid fa-circle-check" },
  ];
  const processSection = pageData?.sections?.find(
    (s: any) => s.type === "process_cards"
  );
  const processCards =
    processSection?.items && processSection.items.length > 0
      ? processSection.items
      : defaultProcessCards;

  // 7. Testimonials Section
  const defaultTestimonials = [
    {
      quote:
        "My experience with Frederick at One Nine has been incredibly positive, particularly in terms of editing my photographs. I am impressed by the professionalism extended to me, as well as the swift turnaround time in handling my items.",
      author: "Photography Professional",
      location: "United Kingdom",
      avatar: "/images/about/test2.webp",
      icon: "fa-solid fa-quote-left",
    },
    {
      quote:
        'I\'ve recently had the opportunity to review the edited photos from the "Millenium Towers" project and I was profoundly impressed. The team at One Nine is top-notch!',
      author: "Real Estate Agent",
      location: "Germany",
      avatar: "/images/about/test4.webp",
      icon: "fa-solid fa-quote-left",
    },
    {
      quote:
        "Frederick was very helpful throughout the process and produced amazing results. The turnaround was super quick, and revisions were handled without any hesitation.",
      author: "E-Commerce Merchant",
      location: "United States",
      avatar: "/images/about/test3.webp",
      icon: "fa-solid fa-quote-left",
    },
  ];
  const testimonialsSection = pageData?.sections?.find(
    (s: any) => s.type === "testimonials"
  );
  const testimonialsHeading =
    testimonialsSection?.heading || "Listen to What";
  const testimonialsHighlight =
    testimonialsSection?.highlightWord || "Our Clients Have to Say About Us.";
  const testimonialsCtaText =
    testimonialsSection?.ctaText || "Start 5 Free Edits";
  const testimonialsCtaLink =
    testimonialsSection?.ctaLink || "/contact-us";
  const testimonialsStarIcon =
    testimonialsSection?.starIcon || "fa-solid fa-star";
  const testimonialItems =
    testimonialsSection?.items && testimonialsSection.items.length > 0
      ? testimonialsSection.items
      : defaultTestimonials;

  // 8. Outsource CTA Content
  const ctaSection = pageData?.sections?.find((s: any) => s.type === "cta");
  const ctaBadge = ctaSection?.badge || "Global Creative Support";
  const ctaBadgeIcon = ctaSection?.badgeIcon || "fa-solid fa-earth-americas";
  const ctaTitle =
    ctaSection?.title || "Outsource Image Editing Services to the Experts";
  const ctaDescription =
    ctaSection?.description ||
    "World-class support helps you discover new ways to enhance your images to connect with your customers, showcase your brand, and fulfill your marketing strategies. Contact One Nine to be your photo editing service partner.";
  const ctaBtnText =
    ctaSection?.buttonText || "Contact Us to Get Free Quote";
  const ctaBtnLink = ctaSection?.buttonLink || "/contact-us";
  const ctaSecondaryText =
    ctaSection?.secondaryButtonText || "View Sample Gallery";
  const ctaSecondaryLink =
    ctaSection?.secondaryButtonLink || "/sample-images";

  return (
    <div className="bg-white">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="banner-badge-attractive">
                <span className="banner-badge-dot" />
                {heroBadgeIcon && <i className={`${heroBadgeIcon} text-[#331638]`} />}
                <span>{heroBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B0B1E] tracking-tight leading-[1.12]">
                {heroTitle}
              </h1>

              <div className="space-y-4 text-sm sm:text-base text-[#5C4D61] leading-relaxed max-w-2xl">
                {heroParagraphs.map((para, i) => (
                  <p key={i} className="!mb-0">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href={ctaLink}
                  className="btn-brand-primary px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>{ctaText}</span>
                  <i className="fa-solid fa-arrow-right text-[11px]" />
                </Link>
                <Link
                  href="/services"
                  className="btn-brand-secondary px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>Explore Services</span>
                </Link>
              </div>

              <nav aria-label="Breadcrumb" className="pt-2">
                <ol className="flex items-center gap-2 text-xs sm:text-sm text-[#5C4D61] list-none p-0 m-0">
                  <li>
                    <Link href="/" className="text-[#331638] hover:underline font-semibold">
                      Home
                    </Link>
                  </li>
                  <li className="text-[#A692AC]">&gt;</li>
                  <li className="text-[#1B0B1E] font-semibold">About Us</li>
                </ol>
              </nav>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white p-3 sm:p-4 border border-[#E5DCE8] shadow-[0_24px_60px_-15px_rgba(51,22,56,0.18)]">
                <div className="overflow-hidden rounded-2xl bg-[#FAF8FB]">
                  <img
                    alt={heroTitle}
                    src={heroImage}
                    className="w-full h-auto max-h-[460px] object-cover rounded-2xl"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src = "/images/about/about-banner-540x671.webp";
                    }}
                  />
                </div>
                <div className="mt-3 px-4 py-3 rounded-2xl bg-[#331638] text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center text-[#E9D5FF] text-xs">
                      <i className="fa-solid fa-award" />
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-tight">ISO-Grade Studio</div>
                      <div className="text-[11px] text-[#D7C8DB]">200+ Certified Photo Artists</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-[#E9D5FF] whitespace-nowrap">
                    12–24h SLA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MILESTONE STATISTICS GRID */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {statsItems.map((stat: any, idx: number) => {
              const statIcon =
                stat.icon || defaultStatIcons[idx % defaultStatIcons.length];
              return (
                <div
                  key={idx}
                  className="group industrial-card relative overflow-hidden bg-white border border-[#E2DAE6] rounded-2xl p-5 sm:p-6 shadow-[0_10px_30px_-10px_rgba(27,11,30,0.1)] hover:shadow-[0_20px_44px_-12px_rgba(51,22,56,0.2)] hover:border-[#331638]/55 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#331638] via-[#5B2866] to-[#9333EA] opacity-85 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight tabular-nums text-[#1B0B1E] group-hover:text-[#331638] transition-colors">
                      {stat.value}
                    </span>
                    <div className="industrial-icon-socket w-11 h-11 rounded-xl bg-[#F4EFF6] border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:border-[#331638] group-hover:text-white flex items-center justify-center text-base transition-all duration-200 shadow-sm shrink-0">
                      <i className={`${normalizeFaIcon(statIcon)} text-[#331638] group-hover:text-white transition-colors`} />
                    </div>
                  </div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5C4D61] !mb-0">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HUMAN-IN-THE-LOOP & AUTOMATION SECTION */}
      <section className="py-16 lg:py-24 bg-[#FAF8FB] border-y border-[#E5DCE8]/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#331638] bg-[#F3E8F6] border border-[#DFC7E5] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#331638]" />
              <span>Human-in-the-Loop Precision</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1B0B1E] tracking-tight leading-[1.18]">
              {automationTitle}
            </h2>
          </div>

          <div className="rounded-3xl bg-white border border-[#E5DCE8] p-4 sm:p-6 shadow-sm mb-8 overflow-hidden">
            <img
              alt="Global Post-Production Workflow"
              src={automationImage}
              className="w-full h-auto max-h-[280px] object-contain mx-auto rounded-2xl"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = "/images/about/country-info-1000x250.webp";
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {automationParagraphs.map((para: string, i: number) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-[#E5DCE8] shadow-xs flex flex-col justify-between"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-7 h-7 rounded-lg bg-[#331638] text-white text-xs font-extrabold flex items-center justify-center">
                    0{i + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#331638]">
                    {i === 0 ? "Philosophy" : i === 1 ? "Workflow" : "Advantage"}
                  </span>
                </div>
                <p className="text-sm text-[#5C4D61] leading-relaxed !mb-0">{para}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SCALE WITH YOU SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#331638] bg-[#F7F1F8] border border-[#E5D4E8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#331638]" />
                <span>Elastic Studio Capacity</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1B0B1E] tracking-tight leading-[1.18]">
                {scaleTitle}
              </h2>

              <p className="text-sm sm:text-base text-[#5C4D61] leading-relaxed">
                {scaleDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { icon: "fa-solid fa-bolt", label: "12–24h Delivery" },
                  { icon: "fa-solid fa-layer-group", label: "Bulk Volume Ready" },
                  { icon: "fa-solid fa-shield-halved", label: "Strict NDA Security" },
                ].map((badgeItem, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FAF8FB] border border-[#E5DCE8] text-xs font-bold text-[#1B0B1E]"
                  >
                    <i className={`${badgeItem.icon} text-[#331638]`} />
                    <span>{badgeItem.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#FAF8FB] p-4 sm:p-5 border border-[#E5DCE8] shadow-[0_20px_50px_-15px_rgba(51,22,56,0.14)]">
                <img
                  alt="One Nine Professionals"
                  src={scaleImage}
                  className="w-full h-auto object-cover rounded-2xl mx-auto"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.src = "/images/about/professionals-1.webp";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY BUSINESSES CHOOSE ONE NINE */}
      <section className="py-16 lg:py-24 bg-[#FAF8FB] border-y border-[#E5DCE8]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#331638] bg-[#F3E8F6] border border-[#DFC7E5] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#331638]" />
              <span>Our Core Differentiators</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1B0B1E] tracking-tight mb-3">
              {whyChooseTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5C4D61] leading-relaxed">
              {whyChooseDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {whyChooseItems.map((item: any, idx: number) => {
              const itemIcon =
                item.icon ||
                defaultWhyChooseIcons[idx % defaultWhyChooseIcons.length];
              return (
                <div
                  key={idx}
                  className="group industrial-card p-6 rounded-2xl bg-white border border-[#E2DAE6] shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(51,22,56,0.18)] hover:border-[#331638]/55 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="industrial-icon-socket w-12 h-12 rounded-xl bg-[#F4EFF6] border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:border-[#331638] group-hover:text-white flex items-center justify-center text-lg transition-all duration-200 shadow-sm shrink-0">
                        <i className={`${normalizeFaIcon(itemIcon)} text-[#331638] group-hover:text-white transition-colors`} />
                      </div>
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF8FB] border border-[#E2DAE6] text-[#7E6E85] group-hover:text-[#331638] transition-colors">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#1B0B1E] group-hover:text-[#331638] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5C4D61] leading-relaxed !mb-0">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. STUDIO PILLARS (SECURITY, QUALITY, PRICING, BENEFITS) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B0B1E] tracking-tight mb-2">
              Explore Our Studio Standards
            </h2>
            <p className="text-sm text-[#5C4D61]">
              Every engagement is backed by enterprise data security, calibrated QA, and transparent rates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {processCards.map((card: any, idx: number) => (
              <Link
                key={idx}
                href={card.link || "/services"}
                className="group industrial-card relative bg-[#FAF8FB] hover:bg-white rounded-2xl p-6 border border-[#E2DAE6] hover:border-[#331638]/55 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(51,22,56,0.18)] transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="industrial-icon-socket w-12 h-12 rounded-xl bg-white border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:border-[#331638] group-hover:text-white flex items-center justify-center text-xl shadow-sm transition-all duration-200 shrink-0">
                    <i className={`${normalizeFaIcon(card.icon, "fa-solid fa-shield-halved")} text-[#331638] group-hover:text-white transition-colors`} />
                  </div>
                  <span className="text-xs font-extrabold font-mono text-[#331638] bg-[#F4EFF6] border border-[#DFC7E5] px-2.5 py-1 rounded-lg">
                    {card.number || String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#1B0B1E] group-hover:text-[#331638] transition-colors mb-2">
                    {card.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#331638]">
                    <span>View Details</span>
                    <i className="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS SECTION */}
      <section className="py-20 lg:py-24 bg-[#F7F1F8] text-[#1B0B1E] relative overflow-hidden border-y border-[#E5DCE8]">
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-[#331638]/[0.05] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-[#6B3278]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#331638] bg-white border border-[#DFC7E5] shadow-2xs mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#331638] animate-pulse" />
                <span>Client Testimonials</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1B0B1E] tracking-tight leading-[1.15]">
                {testimonialsHeading}{" "}
                <span className="bg-gradient-to-r from-[#331638] via-[#6B3278] to-[#9333EA] bg-clip-text text-transparent">
                  {testimonialsHighlight}
                </span>
              </h2>
            </div>

            <Link
              href={testimonialsCtaLink}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#331638] hover:bg-[#4A2052] shadow-md shadow-[#331638]/20 transition-all shrink-0"
            >
              <span>{testimonialsCtaText}</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonialItems.map((item: any, idx: number) => (
              <div
                key={idx}
                className="group bg-white border border-[#E5DCE8] rounded-3xl p-7 flex flex-col justify-between shadow-[0_12px_36px_-14px_rgba(51,22,56,0.12)] hover:shadow-[0_24px_50px_-14px_rgba(51,22,56,0.2)] hover:border-[#331638]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-9 h-9 rounded-xl bg-[#F3E8F6] border border-[#DFC7E5] text-[#331638] flex items-center justify-center text-sm">
                      <i className={item.icon || "fa-solid fa-quote-left"} />
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                      {[...Array(5)].map((_, sIdx) => (
                        <i key={sIdx} className={testimonialsStarIcon} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#3A2B3F] leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-5 border-t border-[#E5DCE8]">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#E5D4E8] shrink-0 bg-[#FAF5FB]">
                    <img
                      alt={item.author || "Client Testimonial"}
                      src={item.avatar || "/images/about/test2.webp"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.src = "/images/about/test2.webp";
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1B0B1E] !mb-0">{item.author}</p>
                    <p className="text-xs text-[#5C4D61] !mb-0">{item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. UNIFIED PROFESSIONAL CTA SECTION */}
      <PageCTA
        badge={ctaBadge}
        badgeIcon={ctaBadgeIcon}
        title={ctaTitle}
        description={ctaDescription}
        buttonText={ctaBtnText}
        buttonLink={ctaBtnLink}
        secondaryButtonText={ctaSecondaryText}
        secondaryButtonLink={ctaSecondaryLink}
      />
    </div>
  );
};
