"use client";

import React from "react";
import Link from "next/link";

export interface BackendMaintenanceStateProps {
  badge?: string;
  title?: string;
  message?: string;
  imageSrc?: string;
  compact?: boolean;
  errorCode?: string;
  onRetry?: () => void;
}

export const BackendMaintenanceState: React.FC<BackendMaintenanceStateProps> = ({
  badge = "SYSTEM // UNDER WORK",
  title = "This Page Is Currently Under Work",
  message = "We are syncing live content from our backend servers. Our team is resolving this right now—please retry in a moment or contact our 24/7 studio desk.",
  imageSrc = "/images/under-work.svg",
  compact = false,
  errorCode,
  onRetry,
}) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const card = (
    <div className="bg-white rounded-3xl border border-[#E2DAE6] shadow-[0_24px_60px_-18px_rgba(27,11,30,0.16)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Illustration Panel */}
        <div className="lg:col-span-6 bg-[#FAF8FB] border-b lg:border-b-0 lg:border-r border-[#E2DAE6] p-6 sm:p-8 flex items-center justify-center">
          <img
            src={imageSrc}
            alt="Content Under Work Illustration"
            className="w-full max-w-[440px] h-auto object-contain"
          />
        </div>

        {/* Message & Actions Panel */}
        <div className="lg:col-span-6 p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono text-[10.5px] font-bold uppercase tracking-widest bg-amber-50 border border-amber-200 text-amber-800">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>{badge}</span>
            </span>
            {errorCode && (
              <span className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#F4EFF6] border border-[#E2D6E7] text-[#5C4D61]">
                {errorCode}
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1B0B1E] tracking-tight leading-tight mb-0">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-[#5C4D61] leading-relaxed mb-0">
            {message}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#331638] via-[#4A2052] to-[#6B3278] hover:from-[#4A2052] hover:to-[#7B398A] shadow-md shadow-[#331638]/20 transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <i className="fa-solid fa-rotate-right text-xs" />
              <span>Retry Connection</span>
            </button>

            <Link
              href="/contact-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#331638] bg-[#FAF8FB] hover:bg-[#F4EFF6] border border-[#E2D6E7] transition-all"
            >
              <i className="fa-regular fa-paper-plane text-xs" />
              <span>Contact Studio</span>
            </Link>

            {!compact && (
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#5C4D61] hover:text-[#1B0B1E] bg-white hover:bg-slate-50 border border-[#E2DAE6] transition-all"
              >
                <i className="fa-solid fa-house text-xs" />
                <span>Return Home</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (compact) {
    return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{card}</div>;
  }

  return (
    <div className="bg-[#FAF8FB] min-h-[78vh]">
      {/* Dark top header strip so fixed white transparent navbar stays crisp & legible */}
      <div className="relative overflow-hidden bg-[#160819] bg-gradient-to-br from-[#130616] via-[#220D27] to-[#331638] border-b border-[#331638] pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="absolute inset-0 industrial-grid-dark pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono text-[10.5px] font-bold uppercase tracking-widest bg-white/10 border border-white/20 text-[#E9D5FF] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>Studio Status // Syncing</span>
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-0">
            Temporarily Under Work
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-16 relative z-20">
        {card}
      </div>
    </div>
  );
};

export default BackendMaintenanceState;
