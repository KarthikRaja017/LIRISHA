"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PageContent } from "@/types/content";
import { IconPicker } from "@/components/admin/IconPicker";

interface TurnaroundPageEditorProps {
  page?: PageContent;
  onSave: (updatedPage: PageContent) => Promise<void>;
  showToast: (message: string, type?: "success" | "error") => void;
}

const DEFAULT_SLA_TIERS = [
  {
    badge: "12 Hours",
    title: "Express Rush Delivery",
    content: "For urgent editorial and high-priority retail shoots.",
    icon: "fa-solid fa-bolt",
  },
  {
    badge: "24 Hours",
    title: "Standard Production SLA",
    content: "Guaranteed default for studio headshots and clipping.",
    icon: "fa-solid fa-clock",
  },
  {
    badge: "48 Hours",
    title: "Large Volume Batches",
    content: "Overnight turnaround on catalog orders exceeding 500+ assets.",
    icon: "fa-solid fa-layer-group",
  },
];

export const TurnaroundPageEditor: React.FC<TurnaroundPageEditorProps> = ({
  page,
  onSave,
  showToast,
}) => {
  const [saving, setSaving] = useState(false);
  const [pageTitle, setPageTitle] = useState(
    page?.title || "Turnaround Times | One Nine"
  );
  const [metaDescription, setMetaDescription] = useState(
    page?.metaDescription ||
      "Fast 12-24 hour turnaround times with 24/7 global production shifts."
  );

  const [heroBadge, setHeroBadge] = useState(
    page?.hero?.badge || "Fast Delivery"
  );
  const [heroIcon, setHeroIcon] = useState(
    page?.hero?.icon || "fa-solid fa-clock"
  );
  const [heroTitle, setHeroTitle] = useState(
    page?.hero?.title || "Rapid 12 - 24 Hour Turnaround"
  );
  const [heroTagline, setHeroTagline] = useState(
    page?.hero?.tagline ||
      "Round-the-clock operations ensure your deadlines are met consistently across timezones."
  );

  const slaSec = page?.sections?.find((s: any) => s.type === "sla_tiers");
  const [slaTiers, setSlaTiers] = useState<any[]>(
    slaSec?.items && slaSec.items.length > 0 ? slaSec.items : DEFAULT_SLA_TIERS
  );

  const ctaSec = page?.sections?.find((s: any) => s.type === "cta");
  const [ctaHeading, setCtaHeading] = useState(
    ctaSec?.heading || "Need Rush Overnight Processing?"
  );
  const [ctaText, setCtaText] = useState(
    ctaSec?.text || "Upload sample images to benchmark our turnaround speed for your studio."
  );
  const [ctaButtonText, setCtaButtonText] = useState(
    ctaSec?.buttonText || "Schedule Priority Shift"
  );
  const [ctaButtonLink, setCtaButtonLink] = useState(
    ctaSec?.buttonLink || "/contact-us"
  );
  const [ctaIcon, setCtaIcon] = useState(
    ctaSec?.icon || "fa-solid fa-paper-plane"
  );

  useEffect(() => {
    if (page) {
      if (page.title) setPageTitle(page.title);
      if (page.metaDescription) setMetaDescription(page.metaDescription);
      if (page.hero?.badge) setHeroBadge(page.hero.badge);
      if (page.hero?.icon) setHeroIcon(page.hero.icon);
      if (page.hero?.title) setHeroTitle(page.hero.title);
      if (page.hero?.tagline) setHeroTagline(page.hero.tagline);
      const ss = page.sections?.find((s: any) => s.type === "sla_tiers");
      if (ss?.items && ss.items.length > 0) setSlaTiers(ss.items);
      const cs = page.sections?.find((s: any) => s.type === "cta");
      if (cs) {
        if (cs.heading) setCtaHeading(cs.heading);
        if (cs.text) setCtaText(cs.text);
        if (cs.buttonText) setCtaButtonText(cs.buttonText);
        if (cs.buttonLink) setCtaButtonLink(cs.buttonLink);
        if (cs.icon) setCtaIcon(cs.icon);
      }
    }
  }, [page]);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const payload: PageContent = {
        slug: "turnaround-time",
        title: pageTitle,
        metaDescription: metaDescription,
        hero: {
          badge: heroBadge,
          icon: heroIcon,
          title: heroTitle,
          tagline: heroTagline,
        },
        sections: [
          {
            type: "sla_tiers",
            title: "Delivery SLA Windows",
            items: slaTiers,
          },
          {
            type: "cta",
            heading: ctaHeading,
            text: ctaText,
            buttonText: ctaButtonText,
            buttonLink: ctaButtonLink,
            icon: ctaIcon,
          },
        ],
      };
      await onSave(payload);
      showToast("Turnaround Time Page saved successfully!");
    } catch (err: any) {
      showToast(err.message || "Failed to save Turnaround page", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-[#6B3278] text-white flex items-center justify-center text-xl shadow-md shrink-0 aspect-square">
            <i className="fa-solid fa-clock"></i>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-xl font-black text-gray-900 sm:whitespace-nowrap">Turnaround Time Page Studio</h2>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-bold whitespace-nowrap shrink-0">
                Route: /turnaround-time
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 truncate sm:whitespace-normal">
              Manage delivery SLA guarantees, shift coverages, and rush deadlines.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap sm:flex-nowrap">
          <Link
            href="/turnaround-time"
            target="_blank"
            className="px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-2 transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <i className="fa-solid fa-arrow-up-right-from-square text-[#331638]"></i>
            <span>View Live Page</span>
          </Link>
          <button
            type="button"
            onClick={() => handleSave()}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#331638] hover:bg-[#4A2052] text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <i className={`fa-solid ${saving ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
            <span>{saving ? "Saving..." : "Save Turnaround Page"}</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 text-xs">
        <div className="border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#F3E8F6] text-[#331638] flex items-center justify-center text-sm font-bold">
              <i className="fa-solid fa-clock"></i>
            </span>
            <h3 className="text-base font-extrabold text-slate-900">Hero Banner & SLA Assurances</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">Configure delivery speed guarantees and shift SLA messaging.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-800 mb-1.5">Hero Badge Label</label>
            <input
              type="text"
              value={heroBadge}
              onChange={(e) => setHeroBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl outline-none"
            />
          </div>
          <IconPicker
            label="Hero Badge Icon"
            value={heroIcon}
            onChange={setHeroIcon}
            defaultIcon="fa-solid fa-clock"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1.5">
            <i className="fa-solid fa-heading text-[#331638] mr-1.5"></i>
            Headline Title
          </label>
          <input
            type="text"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-bold text-sm border border-slate-300 rounded-xl focus:border-[#331638] focus:ring-4 focus:ring-[#331638]/15 shadow-sm outline-none transition-all"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-800 mb-1.5">
            <i className="fa-regular fa-comment-dots text-[#331638] mr-1.5"></i>
            Tagline / SLA Overview
          </label>
          <textarea
            rows={3}
            value={heroTagline}
            onChange={(e) => setHeroTagline(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-medium border border-slate-300 rounded-xl focus:border-[#331638] focus:ring-4 focus:ring-[#331638]/15 shadow-sm outline-none leading-relaxed transition-all"
          />
        </div>

        <div className="border-t border-slate-100 pt-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-black text-slate-900">Delivery SLA Windows ({slaTiers.length})</h4>
              <p className="text-[11px] text-slate-500">Edit each SLA window title, duration badge, icon, and description.</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setSlaTiers([
                  ...slaTiers,
                  { badge: "6 Hours", title: "Priority Express", content: "Fast-track queue for urgent releases.", icon: "fa-solid fa-bolt" },
                ])
              }
              className="px-3.5 py-2 rounded-xl bg-[#FAF5FB] hover:bg-[#EBD8F0] text-[#331638] font-bold text-xs flex items-center gap-1.5"
            >
              <i className="fa-solid fa-plus"></i> Add SLA Window
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {slaTiers.map((tier, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-800">SLA #{idx + 1}</span>
                  {slaTiers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSlaTiers(slaTiers.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700 text-xs font-bold"
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  )}
                </div>
                <IconPicker
                  label="SLA Icon"
                  value={tier.icon || "fa-solid fa-clock"}
                  onChange={(val) => {
                    const next = [...slaTiers];
                    next[idx] = { ...next[idx], icon: val };
                    setSlaTiers(next);
                  }}
                  defaultIcon="fa-solid fa-clock"
                />
                <input
                  type="text"
                  value={tier.badge || ""}
                  onChange={(e) => {
                    const next = [...slaTiers];
                    next[idx] = { ...next[idx], badge: e.target.value };
                    setSlaTiers(next);
                  }}
                  placeholder="e.g. 12 Hours"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-black text-[#331638] outline-none"
                />
                <input
                  type="text"
                  value={tier.title || ""}
                  onChange={(e) => {
                    const next = [...slaTiers];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setSlaTiers(next);
                  }}
                  placeholder="Tier Title"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none"
                />
                <textarea
                  rows={2}
                  value={tier.content || ""}
                  onChange={(e) => {
                    const next = [...slaTiers];
                    next[idx] = { ...next[idx], content: e.target.value };
                    setSlaTiers(next);
                  }}
                  placeholder="Tier description"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-700 outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5 space-y-4">
          <h4 className="text-sm font-black text-slate-900">Bottom SLA CTA Banner</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={ctaHeading}
              onChange={(e) => setCtaHeading(e.target.value)}
              placeholder="CTA heading"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none"
            />
            <IconPicker
              label="CTA Button Icon"
              value={ctaIcon}
              onChange={setCtaIcon}
              defaultIcon="fa-solid fa-paper-plane"
            />
          </div>
          <textarea
            rows={2}
            value={ctaText}
            onChange={(e) => setCtaText(e.target.value)}
            placeholder="CTA subtext"
            className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-slate-800 outline-none"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={ctaButtonText}
              onChange={(e) => setCtaButtonText(e.target.value)}
              placeholder="CTA Button Text"
              className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none"
            />
            <input
              type="text"
              value={ctaButtonLink}
              onChange={(e) => setCtaButtonLink(e.target.value)}
              placeholder="/contact-us"
              className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-slate-800 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <i className="fa-solid fa-circle-info text-[#331638]"></i>
          <span>Updates will be immediately available on the live website.</span>
        </div>
        <button
          type="button"
          onClick={() => handleSave()}
          disabled={saving}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#331638] to-[#5B2866] hover:from-[#4A2052] hover:to-[#6B3278] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-[#331638]/20 transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <i className={`fa-solid ${saving ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
          <span>{saving ? "Saving Changes..." : "Save Turnaround Page"}</span>
        </button>
      </div>
    </div>
  );
};
