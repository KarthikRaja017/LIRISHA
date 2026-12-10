"use client";

import React, { useState, useRef, useEffect } from "react";

export const CURATED_FA_ICONS: { cls: string; label: string }[] = [
  { cls: "fa-solid fa-wand-magic-sparkles", label: "Magic Edit" },
  { cls: "fa-solid fa-camera", label: "Camera" },
  { cls: "fa-solid fa-camera-retro", label: "Retro Camera" },
  { cls: "fa-solid fa-images", label: "Gallery Images" },
  { cls: "fa-solid fa-image", label: "Single Image" },
  { cls: "fa-solid fa-sliders", label: "Adjustments" },
  { cls: "fa-solid fa-palette", label: "Color Palette" },
  { cls: "fa-solid fa-crop-simple", label: "Crop" },
  { cls: "fa-solid fa-scissors", label: "Clipping" },
  { cls: "fa-solid fa-eraser", label: "Background Removal" },
  { cls: "fa-solid fa-bezier-curve", label: "Vector Path" },
  { cls: "fa-solid fa-mask", label: "Alpha Mask" },
  { cls: "fa-solid fa-layer-group", label: "Layers" },
  { cls: "fa-solid fa-house-chimney", label: "Real Estate" },
  { cls: "fa-solid fa-building", label: "Architecture" },
  { cls: "fa-solid fa-ruler-combined", label: "Floor Plans" },
  { cls: "fa-solid fa-cart-shopping", label: "E-Commerce" },
  { cls: "fa-solid fa-bag-shopping", label: "Retail Product" },
  { cls: "fa-solid fa-box-open", label: "Catalog" },
  { cls: "fa-solid fa-shirt", label: "Fashion" },
  { cls: "fa-solid fa-gem", label: "Jewelry / Value" },
  { cls: "fa-solid fa-user-check", label: "Portrait" },
  { cls: "fa-solid fa-user-tie", label: "Corporate" },
  { cls: "fa-solid fa-user-graduate", label: "Certified Artist" },
  { cls: "fa-solid fa-users", label: "Team" },
  { cls: "fa-solid fa-ring", label: "Wedding" },
  { cls: "fa-solid fa-heart", label: "Favorites" },
  { cls: "fa-solid fa-sun", label: "Daylight" },
  { cls: "fa-solid fa-moon", label: "Twilight" },
  { cls: "fa-solid fa-cloud-sun", label: "Sky" },
  { cls: "fa-solid fa-bolt", label: "Fast / Rush" },
  { cls: "fa-solid fa-clock", label: "Turnaround" },
  { cls: "fa-solid fa-stopwatch", label: "Express SLA" },
  { cls: "fa-solid fa-shield-halved", label: "Security" },
  { cls: "fa-solid fa-lock", label: "Privacy / Lock" },
  { cls: "fa-solid fa-file-contract", label: "NDA" },
  { cls: "fa-solid fa-fingerprint", label: "Biometric" },
  { cls: "fa-solid fa-certificate", label: "Certified" },
  { cls: "fa-solid fa-award", label: "Award" },
  { cls: "fa-solid fa-trophy", label: "Trophy" },
  { cls: "fa-solid fa-star", label: "Star Rating" },
  { cls: "fa-solid fa-circle-check", label: "Verified" },
  { cls: "fa-solid fa-check-double", label: "Double QA" },
  { cls: "fa-solid fa-magnifying-glass-chart", label: "Inspection" },
  { cls: "fa-solid fa-tag", label: "Pricing Tag" },
  { cls: "fa-solid fa-tags", label: "Volume Tiers" },
  { cls: "fa-solid fa-money-bill-wave", label: "Rates" },
  { cls: "fa-solid fa-chart-line", label: "Scale" },
  { cls: "fa-solid fa-microchip", label: "AI Workflow" },
  { cls: "fa-solid fa-cloud-arrow-up", label: "Upload" },
  { cls: "fa-solid fa-earth-americas", label: "Global" },
  { cls: "fa-solid fa-headset", label: "Support" },
  { cls: "fa-solid fa-phone", label: "Phone" },
  { cls: "fa-solid fa-envelope", label: "Email" },
  { cls: "fa-regular fa-comment-dots", label: "Live Chat" },
  { cls: "fa-solid fa-circle-info", label: "Info" },
  { cls: "fa-solid fa-book", label: "Glossary" },
  { cls: "fa-solid fa-sitemap", label: "Sitemap" },
  { cls: "fa-solid fa-scale-balanced", label: "Policy" },
  { cls: "fa-solid fa-file-image", label: "Deliverable" },
  { cls: "fa-solid fa-sparkles", label: "Sparkles" },
  { cls: "fa-solid fa-arrow-right", label: "Arrow" },
];

interface IconPickerProps {
  label?: string;
  value: string;
  onChange: (newIcon: string) => void;
  placeholder?: string;
  defaultIcon?: string;
}

export const IconPicker: React.FC<IconPickerProps> = ({
  label,
  value,
  onChange,
  placeholder = "fa-solid fa-wand-magic-sparkles",
  defaultIcon = "fa-solid fa-wand-magic-sparkles",
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const currentIcon = value?.trim() || defaultIcon;
  const filtered = CURATED_FA_ICONS.filter(
    (ic) =>
      ic.label.toLowerCase().includes(search.toLowerCase()) ||
      ic.cls.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-xs font-bold text-slate-800 mb-1.5">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <span
          className="w-9 h-9 rounded-xl bg-[#FAF5FB] border border-[#E5D4E8] text-[#331638] flex items-center justify-center shrink-0 text-sm shadow-2xs"
          title={currentIcon}
        >
          <i className={currentIcon}></i>
        </span>
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 px-3 py-2 text-xs bg-white text-slate-900 font-mono font-semibold border border-slate-300 rounded-xl focus:border-[#331638] focus:ring-2 focus:ring-[#331638]/15 outline-none transition-all shadow-2xs"
        />
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-[#FAF5FB] text-slate-700 hover:text-[#331638] border border-slate-200 hover:border-[#331638]/40 text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer"
        >
          <i className="fa-solid fa-icons mr-1"></i>
          Pick
        </button>
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 z-50 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="relative flex-1">
              <i className="fa-solid fa-magnifying-glass absolute left-2.5 top-2.5 text-slate-400 text-[11px]"></i>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search icons (e.g. camera, shield, tag)..."
                className="w-full pl-7 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 outline-none focus:border-[#331638]"
              />
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="grid grid-cols-5 gap-1.5 max-h-56 overflow-y-auto pr-1">
            {filtered.map((ic) => {
              const selected = currentIcon === ic.cls;
              return (
                <button
                  key={ic.cls}
                  type="button"
                  onClick={() => {
                    onChange(ic.cls);
                    setOpen(false);
                  }}
                  title={`${ic.label} (${ic.cls})`}
                  className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    selected
                      ? "bg-[#331638] text-white border-[#331638] shadow-sm"
                      : "bg-slate-50 hover:bg-[#FAF5FB] text-slate-700 hover:text-[#331638] border-slate-200 hover:border-[#E5D4E8]"
                  }`}
                >
                  <i className={`${ic.cls} text-sm`}></i>
                  <span className="text-[9px] font-semibold leading-tight truncate w-full">
                    {ic.label}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-5 py-6 text-center text-xs text-slate-400">
                No matching icons. You can paste any FontAwesome class directly into the input.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
