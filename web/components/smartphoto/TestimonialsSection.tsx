"use client";

import React from "react";
import Link from "next/link";

export interface HomeReviewItem {
  id?: string | number;
  quote: string;
  authorRole: string;
  authorCompany: string;
  avatar: string;
  boxStyle?: "dark" | "white";
}

export interface HomeTestimonialsData {
  badge?: string;
  headingLine1?: string;
  headingLine2?: string;
  ctaText?: string;
  ctaLink?: string;
  ctaIcon?: string;
  verifiedLabel?: string;
  verifiedIcon?: string;
  starIcon?: string;
  items?: HomeReviewItem[];
}

interface TestimonialsSectionProps {
  initialData?: HomeTestimonialsData;
}

const defaultReviews: HomeReviewItem[] = [
  {
    id: 1,
    quote:
      "Sending 400+ bracketed property shoots a night used to bottleneck our entire MLS calendar. One Nine blends clean window pulls, natural skies, and true-to-life interiors before our agents wake up.",
    authorRole: "Director of Property Media",
    authorCompany: "Harborline Architectural Visuals, USA",
    avatar: "/images/homepage/client-avatar-1.jpg",
  },
  {
    id: 2,
    quote:
      "Every ghost mannequin curve, jewelry highlight, and color match arrives catalog-ready. Across 8,000 seasonal SKUs, our internal QA team barely had to flag a single revision.",
    authorRole: "Head of Studio Production",
    authorCompany: "Kensington Apparel Group, UK",
    avatar: "/images/homepage/client-avatar-2.jpg",
  },
  {
    id: 3,
    quote:
      "Their colorists matched our custom Lightroom profiles down to skin-tone warmth and shadow roll-off. Getting 1,500 culled and graded wedding frames back in 24 hours gave us our weekends back.",
    authorRole: "Principal Photographer",
    authorCompany: "Lumina Event Collective, Canada",
    avatar: "/images/homepage/client-avatar-3.jpg",
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ initialData }) => {
  const badge = initialData?.badge || "Client Endorsements";
  const heading1 = initialData?.headingLine1 || "Trusted by Professional";
  const heading2 = initialData?.headingLine2 || "Photographers & Studios Worldwide";
  const ctaText = initialData?.ctaText && initialData.ctaText !== "Read All Reviews" ? initialData.ctaText : "Start 5 Free Edits";
  const ctaLink =
    initialData?.ctaLink && !initialData.ctaLink.includes("testimonials")
      ? initialData.ctaLink
      : "/contact-us";
  const ctaIcon = initialData?.ctaIcon || "fa-solid fa-arrow-right";
  const verifiedLabel = initialData?.verifiedLabel || "Verified Studio";
  const verifiedIcon = initialData?.verifiedIcon || "fa-solid fa-circle-check";
  const starIcon = initialData?.starIcon || "fa-solid fa-star";
  const reviews =
    initialData?.items && initialData.items.length > 0 ? initialData.items : defaultReviews;

  return (
    <section className="py-24 bg-[#160819] text-white relative overflow-hidden">
      {/* Ambient Radial Spotlight */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#331638]/45 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#6B3278]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-header">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#E9D5FF] bg-white/10 border border-white/15 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8B4FE] animate-pulse" />
              <span>{badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.15]">
              {heading1}{" "}
              <span className="bg-gradient-to-r from-[#E9D5FF] via-[#D8B4FE] to-[#A855F7] bg-clip-text text-transparent">
                {heading2}
              </span>
            </h2>
          </div>

          <Link
            href={ctaLink}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white hover:text-[#331638] border border-white/20 hover:border-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] shrink-0"
          >
            <span>{ctaText}</span>
            <i className={`${ctaIcon} text-[10px]`} />
          </Link>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 reveal-group">
          {reviews.map((rev, idx) => (
            <div
              key={rev.id || idx}
              className="relative bg-white/[0.045] backdrop-blur-xl border border-white/10 rounded-3xl p-7 lg:p-8 flex flex-col justify-between hover:border-[#D8B4FE]/40 hover:bg-white/[0.08] transition-all duration-300 hover:-translate-y-1 group reveal-card"
            >
              <div>
                {/* 5 Stars + Verified Badge */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={starIcon} />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-0.5 rounded-full">
                    <i className={`${verifiedIcon} text-[9px]`} />
                    {verifiedLabel}
                  </span>
                </div>

                <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed mb-6">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-white/10">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 flex-shrink-0 bg-slate-800">
                  <img
                    src={rev.avatar}
                    alt={rev.authorRole}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src = "/images/homepage/client-avatar-1.jpg";
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#E9D5FF] transition-colors">
                    {rev.authorRole}
                  </h4>
                  <p className="text-xs text-slate-400">{rev.authorCompany}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
