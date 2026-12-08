"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface GetStartedCTAProps {
  initialData?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    contactLink?: string;
    email?: string;
    phone?: string;
    buttonText?: string;
    buttonIcon?: string;
    emailIcon?: string;
    phoneIcon?: string;
    chatIcon?: string;
  };
}

export const GetStartedCTA: React.FC<GetStartedCTAProps> = ({ initialData }) => {
  const [copied, setCopied] = useState(false);
  const badge = initialData?.badge || "Zero Risk Free Trial";
  const title = initialData?.title || "Ready to Scale Your Studio's Visual Output?";
  const subtitle =
    initialData?.subtitle ||
    "Send us 5 sample images to calibrate styles and test our turnaround without any upfront commitment.";
  const contactLink = initialData?.contactLink || "/contact-us";
  const email = initialData?.email || "info@lirisha.com";
  const phone = initialData?.phone || "1-855-695-6028";
  const buttonText = initialData?.buttonText || "Get Started";
  const buttonIcon = initialData?.buttonIcon || "fa-solid fa-arrow-right";
  const emailIcon = initialData?.emailIcon || "fa-regular fa-copy";
  const phoneIcon = initialData?.phoneIcon || "fa-solid fa-phone";
  const chatIcon = initialData?.chatIcon || "fa-regular fa-comment-dots";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07152F] via-[#0c2147] to-[#123370] p-8 sm:p-12 shadow-[0_24px_60px_-15px_rgba(7,21,47,0.45)] border border-blue-400/20 reveal">
          {/* Decorative ambient background mesh */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Title & Subtitle */}
            <div className="text-center lg:text-left max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950/70 border border-cyan-400/30 mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {title}
              </h2>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Multi-channel Action Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 sm:gap-3">
              {/* Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-all active:scale-95"
                title="Copy email address"
              >
                <i className={copied ? "fa-regular fa-circle-check text-emerald-400" : `${emailIcon} text-slate-300`} />
                <span>{copied ? "Copied!" : "Email Us"}</span>
              </button>

              {/* Call Button */}
              <a
                href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-all active:scale-95"
              >
                <i className={`${phoneIcon} text-slate-300`} />
                <span>Call Us</span>
              </a>

              {/* Live Chat Trigger */}
              <button
                type="button"
                onClick={() => alert("Our 24/7 client concierge will connect with you immediately.")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-all active:scale-95"
              >
                <i className={`${chatIcon} text-slate-300`} />
                <span>Live Chat</span>
              </button>

              {/* Primary Action Button */}
              <Link
                href={contactLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
              >
                <span>{buttonText}</span>
                <i className={`${buttonIcon} text-[10px]`} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
