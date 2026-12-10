"use client";

import React from "react";
import Link from "next/link";
import { normalizeFaIcon } from "@/lib/icons";

export interface InnerPageHeroProps {
  breadcrumbCurrent: string;
  parentBreadcrumb?: { label: string; href: string };
  badge: string;
  badgeIcon?: string;
  title: string;
  description?: string | string[] | React.ReactNode;
  actions?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

const DefaultStudioConsole: React.FC<{ badge: string }> = ({ badge }) => (
  <div className="rounded-2xl bg-[#1F0B24]/95 border border-white/15 p-4 sm:p-5 shadow-2xl space-y-3 backdrop-blur-xl">
    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E9D5FF]">
          STUDIO // ENTERPRISE PIPELINE
        </span>
      </div>
      <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-[#D7C8DB]">
        ISO 9001:2015
      </span>
    </div>

    <div className="grid grid-cols-2 gap-2.5">
      {[
        { label: "Turnaround SLA", value: "12–24 Hours", accent: "text-white" },
        { label: "First-Pass QC", value: "99.4% Pass", accent: "text-emerald-400" },
        { label: "Editorial Desk", value: "200+ Artists", accent: "text-white" },
        { label: "Asset Security", value: "NDA · SFTP", accent: "text-[#E9D5FF]" },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-3"
        >
          <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C7B3CC]">
            {item.label}
          </div>
          <div className={`font-display text-sm sm:text-base font-bold mt-0.5 ${item.accent}`}>
            {item.value}
          </div>
        </div>
      ))}
    </div>

    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-[#D7C8DB] truncate">
        {badge}
      </span>
      <Link
        href="/contact-us"
        className="font-mono text-[10px] font-bold px-3 py-1.5 rounded-lg bg-white text-[#331638] hover:bg-[#FAF5FB] transition-colors shrink-0 inline-flex items-center gap-1.5"
      >
        <span>5 Free Edits</span>
        <i className="fa-solid fa-arrow-right text-[9px]" />
      </Link>
    </div>
  </div>
);

export const InnerPageHero: React.FC<InnerPageHeroProps> = ({
  breadcrumbCurrent,
  parentBreadcrumb,
  badge,
  badgeIcon = "fa-solid fa-wand-magic-sparkles",
  title,
  description,
  actions,
  rightSlot,
}) => {
  const iconClass = normalizeFaIcon(badgeIcon, "fa-solid fa-wand-magic-sparkles");

  return (
    <section className="relative overflow-hidden bg-[#160819] bg-gradient-to-br from-[#130616] via-[#220D27] to-[#331638] border-b border-[#331638] pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 text-white">
      {/* Architectural grid & atmospheric depth */}
      <div className="absolute inset-0 industrial-grid-dark pointer-events-none" />
      <div className="absolute -top-32 right-0 w-[460px] h-[460px] bg-[#6B3278]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-10 w-[380px] h-[380px] bg-[#A855F7]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (7 cols): Breadcrumb, Eyebrow, Title, Subtitle, Actions */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 font-mono text-xs text-[#C7B3CC] list-none p-0 m-0 flex-wrap">
                  <li>
                    <Link
                      href="/"
                      className="text-[#E9D5FF] hover:text-white transition-colors font-semibold"
                    >
                      Home
                    </Link>
                  </li>
                  {parentBreadcrumb && (
                    <>
                      <li className="text-[#8E7696]">/</li>
                      <li>
                        <Link
                          href={parentBreadcrumb.href}
                          className="text-[#E9D5FF] hover:text-white transition-colors font-semibold"
                        >
                          {parentBreadcrumb.label}
                        </Link>
                      </li>
                    </>
                  )}
                  <li className="text-[#8E7696]">/</li>
                  <li className="text-white/90 font-semibold">{breadcrumbCurrent}</li>
                </ol>
              </nav>
              <span className="text-[#6B5474]">•</span>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono text-[11px] font-bold uppercase tracking-widest text-[#E9D5FF] bg-white/10 border border-white/20 backdrop-blur-sm">
                <i className={`${iconClass} text-[#D8B4FE] text-[10px]`} />
                <span>{badge}</span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-[1.08] mb-0">
              {title}
            </h1>

            {description && (
              Array.isArray(description) ? (
                <div className="space-y-3.5 text-sm sm:text-base text-[#EADDF0]/90 leading-relaxed max-w-2xl">
                  {description.map((para, i) => (
                    <p key={i} className="!mb-0">
                      {para}
                    </p>
                  ))}
                </div>
              ) : typeof description === "string" ? (
                <p className="text-sm sm:text-base text-[#EADDF0]/90 leading-relaxed max-w-2xl mb-0">
                  {description}
                </p>
              ) : (
                <div className="text-sm sm:text-base text-[#EADDF0]/90 leading-relaxed max-w-2xl">
                  {description}
                </div>
              )
            )}

            {actions && (
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}
          </div>

          {/* Right Column (5 cols): Console Card */}
          <div className="lg:col-span-5">
            {rightSlot || <DefaultStudioConsole badge={badge} />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnerPageHero;
