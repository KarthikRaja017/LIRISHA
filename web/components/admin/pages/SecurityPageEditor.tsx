"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PageContent } from "@/types/content";
import { IconPicker } from "@/components/admin/IconPicker";

interface SecurityPageEditorProps {
  page?: PageContent;
  onSave: (updatedPage: PageContent) => Promise<void>;
  showToast: (message: string, type?: "success" | "error") => void;
}

const DEFAULT_PROTOCOLS = [
  {
    title: "Bilateral NDAs",
    content: "Strict legal non-disclosure agreements signed prior to project commencement.",
    icon: "fa-solid fa-file-contract",
  },
  {
    title: "256-Bit SSL Transfer",
    content: "Encrypted SFTP tunnels, FTPS, and AWS S3 private sovereign storage buckets.",
    icon: "fa-solid fa-lock",
  },
  {
    title: "Biometric Facility",
    content: "Restricted terminal access with USB and removable storage ports physically disabled.",
    icon: "fa-solid fa-fingerprint",
  },
  {
    title: "30-Day Purge",
    content: "Automatic server purging of completed raw and PSD assets upon sign-off.",
    icon: "fa-solid fa-clock-rotate-left",
  },
];

export const SecurityPageEditor: React.FC<SecurityPageEditorProps> = ({
  page,
  onSave,
  showToast,
}) => {
  const [saving, setSaving] = useState(false);
  const [pageTitle, setPageTitle] = useState(
    page?.title || "Enterprise Data Security & Confidentiality | One Nine"
  );
  const [metaDescription, setMetaDescription] = useState(
    page?.metaDescription ||
      "At One Nine, we uphold strict information security management standards to safeguard our clients intellectual property and digital visual assets."
  );

  const [heroBadge, setHeroBadge] = useState(
    page?.hero?.badge || "Enterprise Security"
  );
  const [heroIcon, setHeroIcon] = useState(
    page?.hero?.icon || "fa-solid fa-shield-halved"
  );
  const [heroTitle, setHeroTitle] = useState(
    page?.hero?.title || "Enterprise Data Security & Confidentiality | One Nine"
  );
  const [heroTagline, setHeroTagline] = useState(
    page?.hero?.tagline ||
      "Strict NDAs, 256-bit SSL encryption, and air-gapped terminals protecting your visual assets."
  );

  const protoSec = page?.sections?.find((s: any) => s.type === "protocols");
  const [protocols, setProtocols] = useState<any[]>(
    protoSec?.items && protoSec.items.length > 0 ? protoSec.items : DEFAULT_PROTOCOLS
  );

  const ctaSec = page?.sections?.find((s: any) => s.type === "cta");
  const [ctaHeading, setCtaHeading] = useState(
    ctaSec?.heading || "Need Enterprise Security Documentation?"
  );
  const [ctaText, setCtaText] = useState(
    ctaSec?.text || "Request a mutual NDA or dedicated SFTP server onboarding for your studio."
  );
  const [ctaButtonText, setCtaButtonText] = useState(
    ctaSec?.buttonText || "Request Security Brief & Trial"
  );
  const [ctaButtonLink, setCtaButtonLink] = useState(
    ctaSec?.buttonLink || "/contact-us"
  );
  const [ctaIcon, setCtaIcon] = useState(
    ctaSec?.icon || "fa-solid fa-shield-halved"
  );

  useEffect(() => {
    if (page) {
      if (page.title) setPageTitle(page.title);
      if (page.metaDescription) setMetaDescription(page.metaDescription);
      if (page.hero?.badge) setHeroBadge(page.hero.badge);
      if (page.hero?.icon) setHeroIcon(page.hero.icon);
      if (page.hero?.title) setHeroTitle(page.hero.title);
      if (page.hero?.tagline) setHeroTagline(page.hero.tagline);
      const ps = page.sections?.find((s: any) => s.type === "protocols");
      if (ps?.items && ps.items.length > 0) setProtocols(ps.items);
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
        slug: "security",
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
            type: "protocols",
            title: "Core Security Protocols",
            items: protocols,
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
      showToast("Security Page saved successfully!");
    } catch (err: any) {
      showToast(err.message || "Failed to save Security page", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-900 text-white flex items-center justify-center text-xl shadow-md shrink-0 aspect-square">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-xl font-black text-gray-900 sm:whitespace-nowrap">Security & Compliance Studio</h2>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold whitespace-nowrap shrink-0">
                Route: /security
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 truncate sm:whitespace-normal">
              Control NDA disclosures, data security protocols, and software compliance standards.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap sm:flex-nowrap">
          <Link
            href="/security"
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
            <span>{saving ? "Saving..." : "Save Security Page"}</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6 text-xs">
        <div className="border-b pb-4">
          <h3 className="text-base font-bold text-gray-900">Hero Banner &amp; Security Assurances</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-900 mb-1.5">Hero Badge Label</label>
            <input
              type="text"
              value={heroBadge}
              onChange={(e) => setHeroBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none focus:border-[#331638]"
            />
          </div>
          <IconPicker
            label="Hero Badge Icon"
            value={heroIcon}
            onChange={setHeroIcon}
            defaultIcon="fa-solid fa-shield-halved"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-900 mb-2 flex items-center gap-2">
            <i className="fa-solid fa-heading text-[#331638]"></i> Headline Title
          </label>
          <input
            type="text"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-slate-300 rounded-xl font-bold text-slate-900 text-sm focus:outline-none focus:border-[#331638] focus:ring-2 focus:ring-[#331638]/20 shadow-sm transition-all"
            placeholder="Enterprise Data Security & Confidentiality | One Nine"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-900 mb-2 flex items-center gap-2">
            <i className="fa-solid fa-align-left text-[#331638]"></i> Security Commitment Tagline
          </label>
          <textarea
            rows={3}
            value={heroTagline}
            onChange={(e) => setHeroTagline(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-slate-300 rounded-xl font-medium text-slate-900 text-sm leading-relaxed focus:outline-none focus:border-[#331638] focus:ring-2 focus:ring-[#331638]/20 shadow-sm transition-all"
            placeholder="Strict NDAs, 256-bit SSL encryption..."
          />
        </div>

        <div className="border-t border-slate-100 pt-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-black text-slate-900">Security Protocol Cards ({protocols.length})</h4>
              <p className="text-[11px] text-slate-500">All titles, descriptions, and icons save to PostgreSQL.</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setProtocols([
                  ...protocols,
                  { title: "New Security Protocol", content: "Describe the security safeguard...", icon: "fa-solid fa-shield-halved" },
                ])
              }
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5"
            >
              <i className="fa-solid fa-plus"></i> Add Protocol
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {protocols.map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Protocol #{idx + 1}</span>
                  {protocols.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setProtocols(protocols.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700 text-xs font-bold"
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  )}
                </div>
                <IconPicker
                  label="Protocol Card Icon"
                  value={item.icon || "fa-solid fa-shield-halved"}
                  onChange={(val) => {
                    const next = [...protocols];
                    next[idx] = { ...next[idx], icon: val };
                    setProtocols(next);
                  }}
                  defaultIcon="fa-solid fa-shield-halved"
                />
                <input
                  type="text"
                  value={item.title || ""}
                  onChange={(e) => {
                    const next = [...protocols];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setProtocols(next);
                  }}
                  placeholder="Protocol title..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none"
                />
                <textarea
                  rows={2}
                  value={item.content || ""}
                  onChange={(e) => {
                    const next = [...protocols];
                    next[idx] = { ...next[idx], content: e.target.value };
                    setProtocols(next);
                  }}
                  placeholder="Protocol details..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-700 outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5 space-y-4">
          <h4 className="text-sm font-black text-slate-900">Bottom Security CTA Banner</h4>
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
              defaultIcon="fa-solid fa-shield-halved"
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

      <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
        <span className="text-xs text-slate-500 font-medium">Save your changes to update security information across the platform.</span>
        <button
          type="button"
          onClick={() => handleSave()}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[#331638] hover:bg-[#4A2052] text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <i className={`fa-solid ${saving ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
          <span>{saving ? "Saving Changes..." : "Save Security Page"}</span>
        </button>
      </div>
    </div>
  );
};
