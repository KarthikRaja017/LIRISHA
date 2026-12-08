"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getPageContent } from "@/lib/api/content";
import { PageContent } from "@/types/content";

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
  const heroBadgeIcon = pageData?.hero?.badgeIcon || "fa-solid fa-sparkles";
  const heroTitle = pageData?.hero?.title || "About SPE Image Editing Specialists";
  const heroTaglineRaw =
    pageData?.hero?.tagline ||
    "One Nine provides professional, AI-assisted image editing and post-production support to businesses that need high-quality work delivered consistently, efficiently, and at scale. We work as an extension of our clients' teams, helping them manage everything from day-to-day editing requirements to large-volume projects with demanding turnaround times.\n\nOur clients include real estate businesses, e-commerce companies, photography studios, marketing agencies, and other organizations that depend on high-quality visual content. Whether the requirement involves a few specialized edits or thousands of images, we provide the people, processes, and technology needed to keep projects moving without compromising on quality.";
  const heroParagraphs = heroTaglineRaw
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const heroImage =
    pageData?.hero?.image || "/images/about/about-banner-540x671.webp";
  const ctaText = pageData?.hero?.ctaText || "Get a free Quote Note";
  const ctaLink = pageData?.hero?.ctaLink || "/contact-us";

  // 2. Statistics Section Content
  const defaultStatIcons = [
    "fa-solid fa-trophy",
    "fa-solid fa-clock",
    "fa-solid fa-diagram-project",
    "fa-solid fa-face-smile",
  ];
  const defaultStats = [
    { value: "05+", label: "AWARDS REWARDED", icon: defaultStatIcons[0] },
    { value: "13+", label: "YEARS OF EXPERIENCE", icon: defaultStatIcons[1] },
    { value: "1000+", label: "COMPLETED PROJECT", icon: defaultStatIcons[2] },
    { value: "1300+", label: "HAPPY CLIENT", icon: defaultStatIcons[3] },
  ];
  const statsSection = pageData?.sections?.find(
    (s: any) => s.type === "statistics"
  );
  const statsItems =
    statsSection?.items && statsSection.items.length > 0
      ? statsSection.items
      : defaultStats;
  const dividerIcon1 =
    statsSection?.dividerIcon1 || "/images/about/camera-stand-icon.webp";
  const dividerIcon2 =
    statsSection?.dividerIcon2 || "/images/about/flash-icon-76x106.webp";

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
    "At SPE, technology is part of the workflow, but it does not replace human expertise.",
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
    "Our approach combines experienced editors, AI-assisted workflows, and structured quality checks to help businesses manage image editing requirements more efficiently. Technology helps us reduce repetitive effort and improve turnaround times, while human expertise remains responsible for reviewing and refining every project. With scalable teams, secure processes, licensed software, and flexible support models, we help global clients maintain quality while controlling costs.";
  const whyChooseItems =
    whyChooseSection?.items && whyChooseSection.items.length > 0
      ? whyChooseSection.items
      : defaultWhyChooseItems;

  const halfIndex = Math.ceil(whyChooseItems.length / 2);
  const whyChooseCol1 = whyChooseItems.slice(0, halfIndex);
  const whyChooseCol2 = whyChooseItems.slice(halfIndex);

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
    testimonialsSection?.ctaText || "See More Reviews";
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
    ctaSection?.secondaryButtonText || "Contact Our Team";
  const ctaSecondaryLink =
    ctaSection?.secondaryButtonLink || "/contact-us";

  // 9. Case Studies Section
  const defaultCaseStudies = [
    {
      badge: "Image Clipping",
      badgeIcon: "fa-solid fa-scissors",
      title: "Time-critical Image Clipping Project for Atlanta-based Design Agency",
      subtitle: "",
      link: "/image-clipping/image-clipping-for-design-agency",
    },
    {
      badge: "Image Editing",
      badgeIcon: "fa-solid fa-car",
      title: "UK's Largest Automotive Seller Clips 5000 Images with SPE's Image Clipping Support",
      subtitle: "The Client: An Enduring Symbol of Successful Car Sales",
      link: "/image-manipulation/car-image-clipping",
    },
  ];
  const caseStudiesSection = pageData?.sections?.find(
    (s: any) => s.type === "case_studies"
  );
  const caseStudiesEyebrow =
    caseStudiesSection?.eyebrow || "Our Success Story";
  const caseStudiesHeading =
    caseStudiesSection?.heading || "Photo Editing";
  const caseStudiesHighlight =
    caseStudiesSection?.highlightWord || "Case Study";
  const caseStudiesCtaText =
    caseStudiesSection?.ctaText || "See More Success Stories";
  const caseStudiesCtaLink =
    caseStudiesSection?.ctaLink || "/sample-images";
  const caseStudyItems =
    caseStudiesSection?.items && caseStudiesSection.items.length > 0
      ? caseStudiesSection.items
      : defaultCaseStudies;

  const renderDivider = (dividerValue: string, altText: string) => {
    if (dividerValue.startsWith("fa-")) {
      return (
        <div className="stastic-divider-img">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-[#1265E8] flex items-center justify-center text-lg shadow-2xs">
            <i className={dividerValue}></i>
          </div>
        </div>
      );
    }
    return (
      <div className="stastic-divider-img">
        <Image alt={altText} width={40} height={48} src={dividerValue} />
      </div>
    );
  };

  return (
    <div className="about-page-inner">
      {/* 1. BANNER SECTION */}
      <div className="banner-section aboutus-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row align-items-center">
            <div className="col-md-6 d-flex align-items-center">
              <div className="banner-text">
                <div className="banner-badge-attractive">
                  <span className="banner-badge-dot"></span>
                  {heroBadgeIcon && <i className={`${heroBadgeIcon} text-[#1265E8]`}></i>}
                  <span>{heroBadge}</span>
                </div>
                <h1>{heroTitle}</h1>
                {heroParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <div className="cta-button-banner">
                  <Link href={ctaLink} className="btn round-button cta-btn">
                    {ctaText}
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="banner-img">
                <Image
                  alt={heroTitle}
                  title={heroTitle}
                  width={540}
                  height={671}
                  className="img-fluid"
                  src={heroImage}
                  priority
                  unoptimized={heroImage.startsWith("http")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STATISTIC SECTION */}
      <div className="section stastic-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row">
            <div className="col-md-12 stastic-counter-row pt-3">
              {statsItems.map((stat: any, idx: number) => {
                const statIcon =
                  stat.icon || defaultStatIcons[idx % defaultStatIcons.length];
                return (
                  <React.Fragment key={idx}>
                    <div className="stastic-counter mb-2 flex flex-col items-center">
                      {statIcon && (
                        <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-[#1265E8] flex items-center justify-center text-lg mb-2.5 shadow-2xs">
                          <i className={statIcon}></i>
                        </div>
                      )}
                      <div className="stastic-head">{stat.value}</div>
                      <div className="stastic-desc">{stat.label}</div>
                    </div>

                    {idx < statsItems.length - 1 && (
                      <>
                        <div className="line-seperator">
                          <div className="line"></div>
                        </div>
                        {renderDivider(
                          idx % 2 === 0 ? dividerIcon1 : dividerIcon2,
                          "studio-divider-icon"
                        )}
                      </>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. SERVICE INTRO ABOUT (AI-Assisted Human Expertise) */}
      <div
        className="service-intro-about mt-5"
        style={{ background: "#e4eaff", padding: "70px 0px 50px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row mb-3">
            <div className="col-md-12 mb-2 text-center mar-auto">
              <h2 className="heading-h2 w-60 element-center">
                {automationTitle}
              </h2>
            </div>
            <div className="col-md-12 mb-4 text-center">
              <Image
                alt="Country Info"
                title="country-info"
                width={1000}
                height={250}
                className="img-fluid mx-auto"
                src={automationImage}
                unoptimized={automationImage.startsWith("http")}
              />
            </div>
            <div className="col-md-12 text-center mar-auto w-95 mt-3 mb-4">
              {automationParagraphs.map((para: string, i: number) => (
                <p key={i} className="w-90 element-center">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. SCALE SECTION */}
      <div className="service-section eclipse-style-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row mb-3 align-items-center">
            <div className="col-md-6">
              <div className="service-div w-80">
                <h2 className="heading-h2">{scaleTitle}</h2>
              </div>
              <div>
                <p>{scaleDescription}</p>
              </div>
            </div>
            <div className="col-md-6 text-center">
              <Image
                alt="Professionals"
                title="Professionals"
                width={500}
                height={350}
                className="img-fluid mx-auto"
                src={scaleImage}
                unoptimized={scaleImage.startsWith("http")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. WHY BUSINESSES CHOOSE ONE NINE */}
      <div className="section eclipse-style-right" style={{ padding: "0px 0px 50px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row mb-5">
            <div className="col-md-12 text-center">
              <h2 className="w-90 element-center heading-h2">
                {whyChooseTitle}
              </h2>
              <p className="w-90 element-center">
                {whyChooseDescription}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[whyChooseCol1, whyChooseCol2].map((col, cIdx) => (
              <div key={cIdx} className="space-y-5">
                {col.map((item: any, idx: number) => {
                  const globalIdx = cIdx === 0 ? idx : halfIndex + idx;
                  const itemIcon =
                    item.icon ||
                    defaultWhyChooseIcons[globalIdx % defaultWhyChooseIcons.length];
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200/70 text-[#1265E8] flex items-center justify-center text-lg shrink-0 shadow-2xs">
                        <i className={itemIcon}></i>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#0c1624] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed m-0">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. QUALITY PROCESS CARDS */}
      <section className="sec-quality-process mt-5 mb-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row">
            <div className="col-12">
              <ul className="quality-process-list mb-4">
                {processCards.map((card: any, idx: number) => (
                  <li key={idx}>
                    <Link href={card.link || "/services"} className="q-process-box">
                      <div className="counter">
                        {card.number || String(idx + 1).padStart(2, "0")}
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/80 text-[#1265E8] flex items-center justify-center text-2xl mb-3 shadow-xs">
                        <i className={card.icon || "fa-solid fa-shield-halved"}></i>
                      </div>
                      <span>{card.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <div className="testimonials-section mb-5 mt-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-h2">
            {testimonialsHeading}{" "}
            <span className="hover">{testimonialsHighlight}</span>
          </h2>
          <Link
            href={testimonialsCtaLink}
            className="btn round-button read-more-button"
            title={testimonialsCtaText}
          >
            {testimonialsCtaText}
          </Link>

          <div className="row">
            {testimonialItems.map((item: any, idx: number) => (
              <div
                key={idx}
                className={`col-md-4 ${idx === testimonialItems.length - 1 ? "last" : ""}`}
              >
                <div
                  className={`testimonial-box ${
                    idx === 0 ? "first" : idx === 1 ? "second" : "third"
                  }`}
                  id={`testimonial${idx + 1}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-8 h-8 rounded-lg bg-blue-50 text-[#1265E8] flex items-center justify-center text-xs">
                      <i className={item.icon || "fa-solid fa-quote-left"}></i>
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                      {[...Array(5)].map((_, sIdx) => (
                        <i key={sIdx} className={testimonialsStarIcon}></i>
                      ))}
                    </div>
                  </div>
                  <p className="test-text">{item.quote}</p>
                  <div className="test-meta">
                    <div className="test-img">
                      <Image
                        alt={item.author || "Client Testimonial"}
                        width={55}
                        height={55}
                        src={item.avatar || "/images/about/test2.webp"}
                        unoptimized={(item.avatar || "").startsWith("http")}
                      />
                    </div>
                    <div className="test-meta-text">
                      <p className="tname">{item.author}</p>
                      <p className="tdesc">{item.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. CTA SECTION */}
      <section className="section cta-section py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto cta-card-attractive p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C8F8]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1265E8]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-[#00C8F8] text-xs font-bold uppercase tracking-widest px-3 py-1 bg-[rgba(0,200,248,0.1)] rounded-full border border-[rgba(0,200,248,0.2)] mb-4">
                {ctaBadgeIcon && <i className={ctaBadgeIcon}></i>}
                <span>{ctaBadge}</span>
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                {ctaTitle}
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                {ctaDescription}
              </p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <Link
                  href={ctaBtnLink}
                  className="btn-brand-primary px-8 py-3.5 rounded-full font-semibold text-base shadow-xl inline-flex items-center gap-2"
                >
                  {ctaBtnText}
                  <i className="fa-solid fa-arrow-right text-xs"></i>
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

      {/* 9. PORTRAIT CASE STUDIES SECTION */}
      <div className="section portrait-cs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="row">
            {/* Title Column */}
            <div className="col-md-4 mb-3">
              <h5>{caseStudiesEyebrow}</h5>
              <h2 className="heading-h2">
                {caseStudiesHeading}{" "}
                <span className="hover">{caseStudiesHighlight}</span>
              </h2>
              <Link
                href={caseStudiesCtaLink}
                className="btn round-button read-more-button"
                title={caseStudiesCtaText}
              >
                {caseStudiesCtaText}
              </Link>
            </div>

            {caseStudyItems.map((study: any, idx: number) => (
              <div key={idx} className="col-md-4 mb-3">
                <div className="other-cs-inner-service">
                  <div className="cs-heading-inner-service">
                    <span
                      className={`${idx % 2 === 0 ? "cs-tab1" : "cs-tab2"} inline-flex items-center gap-1.5`}
                    >
                      {study.badgeIcon && <i className={study.badgeIcon}></i>}
                      <span>{study.badge}</span>
                    </span>
                    <h3 className="cs-title-inner-service">
                      <Link href={study.link || "/sample-images"}>
                        {study.title}
                      </Link>
                    </h3>
                    {study.subtitle && (
                      <p style={{ fontSize: "14px", color: "#666", marginBottom: "12px" }}>
                        {study.subtitle}
                      </p>
                    )}
                    <Link
                      href={study.link || "/sample-images"}
                      className="cs-button"
                    >
                      VIEW NOW &#129030;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
