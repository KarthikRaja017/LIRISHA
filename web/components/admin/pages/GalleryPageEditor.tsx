"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { GalleryTab, GalleryItem, PageContent } from "@/types/content";
import { ImageUploadButton } from "@/components/admin/ImageUploadButton";
import { IconPicker } from "@/components/admin/IconPicker";

interface GalleryPageEditorProps {
  galleryTabs: GalleryTab[];
  sampleImagesPage?: PageContent;
  onSaveTab: (tab: GalleryTab) => Promise<void>;
  onDeleteTab: (id: string) => Promise<void>;
  onSavePage?: (page: PageContent) => Promise<void>;
  showToast: (message: string, type?: "success" | "error") => void;
}

export const GalleryPageEditor: React.FC<GalleryPageEditorProps> = ({
  galleryTabs,
  sampleImagesPage,
  onSaveTab,
  onDeleteTab,
  onSavePage,
  showToast,
}) => {
  const [mode, setMode] = useState<"tabs" | "page_settings">("tabs");
  const [selectedTabId, setSelectedTabId] = useState<string>(
    galleryTabs[0]?.id || ""
  );
  const [saving, setSaving] = useState(false);
  const [savingPage, setSavingPage] = useState(false);

  const activeTab =
    galleryTabs.find((t) => t.id === selectedTabId) || galleryTabs[0];

  const [tabForm, setTabForm] = useState<GalleryTab | null>(
    activeTab ? { ...activeTab } : null
  );

  // Page-level settings (Hero Banner, Tab Icons, Bottom CTA) stored in `pages` table slug="sample-images"
  const [heroBadge, setHeroBadge] = useState(
    sampleImagesPage?.hero?.badge || "Retouching Portfolio & Deliverables"
  );
  const [heroIcon, setHeroIcon] = useState(
    sampleImagesPage?.hero?.icon || "fa-solid fa-images"
  );
  const [heroTitle, setHeroTitle] = useState(
    sampleImagesPage?.hero?.title || "Sample Image Gallery"
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    sampleImagesPage?.hero?.tagline ||
      "Explore side-by-side interactive before-and-after comparisons across our professional post-production specialties."
  );

  const initialTabIconsSec = sampleImagesPage?.sections?.find(
    (s: any) => s.type === "tab_icons"
  );
  const [tabIcons, setTabIcons] = useState<Record<string, string>>(
    initialTabIconsSec?.icons || {}
  );

  const initialCtaSec = sampleImagesPage?.sections?.find(
    (s: any) => s.type === "cta"
  );
  const [ctaBadge, setCtaBadge] = useState(
    initialCtaSec?.badge || "Free Pilot Assessment"
  );
  const [ctaBadgeIcon, setCtaBadgeIcon] = useState(
    initialCtaSec?.badgeIcon || "fa-solid fa-sparkles"
  );
  const [ctaTitle, setCtaTitle] = useState(
    initialCtaSec?.title || "Want to Test Our Quality on Your Own Images?"
  );
  const [ctaDescription, setCtaDescription] = useState(
    initialCtaSec?.description ||
      "Send us up to 5 raw photos today for a complimentary sample edit calibrated to your exact studio guidelines."
  );
  const [ctaBtnText, setCtaBtnText] = useState(
    initialCtaSec?.buttonText || "Claim 5 Free Edits"
  );
  const [ctaBtnLink, setCtaBtnLink] = useState(
    initialCtaSec?.buttonLink || "/contact-us"
  );
  const [ctaSecondaryText, setCtaSecondaryText] = useState(
    initialCtaSec?.secondaryButtonText || "Explore All Services"
  );
  const [ctaSecondaryLink, setCtaSecondaryLink] = useState(
    initialCtaSec?.secondaryButtonLink || "/services"
  );

  useEffect(() => {
    if (activeTab) {
      setTabForm({ ...activeTab });
    }
  }, [selectedTabId, galleryTabs]);

  useEffect(() => {
    if (sampleImagesPage) {
      if (sampleImagesPage.hero?.badge) setHeroBadge(sampleImagesPage.hero.badge);
      if (sampleImagesPage.hero?.icon) setHeroIcon(sampleImagesPage.hero.icon);
      if (sampleImagesPage.hero?.title) setHeroTitle(sampleImagesPage.hero.title);
      if (sampleImagesPage.hero?.tagline) setHeroSubtitle(sampleImagesPage.hero.tagline);
      const ti = sampleImagesPage.sections?.find((s: any) => s.type === "tab_icons");
      if (ti?.icons) setTabIcons(ti.icons);
      const ct = sampleImagesPage.sections?.find((s: any) => s.type === "cta");
      if (ct) {
        if (ct.badge) setCtaBadge(ct.badge);
        if (ct.badgeIcon) setCtaBadgeIcon(ct.badgeIcon);
        if (ct.title) setCtaTitle(ct.title);
        if (ct.description) setCtaDescription(ct.description);
        if (ct.buttonText) setCtaBtnText(ct.buttonText);
        if (ct.buttonLink) setCtaBtnLink(ct.buttonLink);
        if (ct.secondaryButtonText) setCtaSecondaryText(ct.secondaryButtonText);
        if (ct.secondaryButtonLink) setCtaSecondaryLink(ct.secondaryButtonLink);
      }
    }
  }, [sampleImagesPage]);

  const handleAddNewTab = () => {
    const newId = `tab-${Date.now()}`;
    const newTab: GalleryTab = {
      id: newId,
      name: "New Gallery Category",
      items: [
        {
          id: `item-${Date.now()}`,
          title: "Comparison Sample",
          beforeSrc: "/images/gallery/sample-before.webp",
          beforeAlt: "Before",
          afterSrc: "/images/gallery/sample-after.webp",
          afterAlt: "After",
        },
      ],
    };
    setTabForm(newTab);
    setSelectedTabId(newId);
    setMode("tabs");
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!tabForm) return;
    setSaving(true);
    try {
      await onSaveTab(tabForm);
      showToast(`Gallery Tab '${tabForm.name}' saved successfully!`);
    } catch (err: any) {
      showToast(err.message || "Failed to save gallery tab", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleSavePageSettings = async () => {
    if (!onSavePage) return;
    setSavingPage(true);
    try {
      const payload: PageContent = {
        slug: "sample-images",
        title: "Sample Images & Portfolio Gallery | One Nine",
        metaDescription: heroSubtitle,
        hero: {
          badge: heroBadge,
          icon: heroIcon,
          title: heroTitle,
          tagline: heroSubtitle,
        },
        sections: [
          {
            type: "tab_icons",
            icons: tabIcons,
          },
          {
            type: "cta",
            badge: ctaBadge,
            badgeIcon: ctaBadgeIcon,
            title: ctaTitle,
            description: ctaDescription,
            buttonText: ctaBtnText,
            buttonLink: ctaBtnLink,
            secondaryButtonText: ctaSecondaryText,
            secondaryButtonLink: ctaSecondaryLink,
          },
        ],
      };
      await onSavePage(payload);
      showToast("Portfolio Banner, Icons & CTA saved to database!");
    } catch (err: any) {
      showToast(err.message || "Failed to save portfolio page settings", "error");
    } finally {
      setSavingPage(false);
    }
  };

  const handleDelete = async () => {
    if (!tabForm) return;
    if (!confirm(`Delete gallery category '${tabForm.name}' and all its comparison photos?`)) {
      return;
    }
    try {
      await onDeleteTab(tabForm.id);
      showToast("Gallery category removed");
      const remaining = galleryTabs.filter((t) => t.id !== tabForm.id);
      if (remaining.length > 0) {
        setSelectedTabId(remaining[0].id);
      }
    } catch (err: any) {
      showToast(err.message || "Failed to delete tab", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white flex items-center justify-center text-xl shadow-md shrink-0 aspect-square">
            <i className="fa-solid fa-images"></i>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-black text-gray-900 whitespace-nowrap">Sample Images &amp; Portfolio Studio</h2>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 font-bold whitespace-nowrap shrink-0">
                Route: /sample-images
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 truncate sm:whitespace-normal">
              Manage portfolio hero banner, category tab icons, CTA section, and before/after photo comparisons.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap sm:flex-nowrap">
          <Link
            href="/sample-images"
            target="_blank"
            className="px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-2 transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <i className="fa-solid fa-arrow-up-right-from-square text-[#ff5b0a]"></i>
            <span>View Live Gallery</span>
          </Link>
          {mode === "tabs" ? (
            <>
              <button
                type="button"
                onClick={handleAddNewTab}
                className="px-4 py-2.5 rounded-xl bg-orange-50 text-[#ff5b0a] border border-orange-200 hover:bg-orange-100 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-all"
              >
                <i className="fa-solid fa-plus"></i> Add Category
              </button>
              <button
                type="button"
                onClick={() => handleSave()}
                disabled={saving || !tabForm}
                className="px-5 py-2.5 rounded-xl bg-[#ff5b0a] hover:bg-[#e04f05] text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <i className={`fa-solid ${saving ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
                <span>{saving ? "Saving..." : "Save Gallery Tab"}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSavePageSettings}
              disabled={savingPage}
              className="px-5 py-2.5 rounded-xl bg-[#1265E8] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <i className={`fa-solid ${savingPage ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
              <span>{savingPage ? "Saving..." : "Save Banner & Icons"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setMode("tabs")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            mode === "tabs"
              ? "bg-[#1c2a5a] text-white shadow-md"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <i className="fa-solid fa-layer-group"></i>
          <span>Gallery Categories &amp; Comparisons ({galleryTabs.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("page_settings")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            mode === "page_settings"
              ? "bg-[#1c2a5a] text-white shadow-md"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <i className="fa-solid fa-icons"></i>
          <span>Hero Banner, Category Icons &amp; CTA</span>
        </button>
      </div>

      {mode === "page_settings" ? (
        <div className="space-y-6 text-xs">
          {/* Hero Banner Config */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <i className="fa-solid fa-heading text-[#1265E8]"></i>
              <span>Portfolio Hero Banner &amp; Icon</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Hero Badge Label</label>
                <input
                  type="text"
                  value={heroBadge}
                  onChange={(e) => setHeroBadge(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl outline-none focus:border-[#1265E8]"
                />
              </div>
              <IconPicker
                label="Hero Badge Icon"
                value={heroIcon}
                onChange={setHeroIcon}
                defaultIcon="fa-solid fa-images"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1.5">Main Headline (H1)</label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-bold text-sm border border-slate-300 rounded-xl outline-none focus:border-[#1265E8]"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1.5">Hero Subtitle</label>
              <textarea
                rows={2}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-medium border border-slate-300 rounded-xl outline-none focus:border-[#1265E8]"
              />
            </div>
          </div>

          {/* Category Tab Icons */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <i className="fa-solid fa-icons text-[#ff5b0a]"></i>
              <span>Category Tab Icons ({galleryTabs.length})</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {galleryTabs.map((tab) => (
                <div key={tab.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{tab.name}</span>
                    <span className="text-[10px] font-mono text-slate-500">{tab.id}</span>
                  </div>
                  <IconPicker
                    value={tabIcons[tab.id] || ""}
                    onChange={(val) =>
                      setTabIcons((prev) => ({ ...prev, [tab.id]: val }))
                    }
                    placeholder="fa-solid fa-images"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <i className="fa-solid fa-bullhorn text-emerald-600"></i>
              <span>Bottom Call-to-Action Card</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">CTA Badge Text</label>
                <input
                  type="text"
                  value={ctaBadge}
                  onChange={(e) => setCtaBadge(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl outline-none"
                />
              </div>
              <IconPicker
                label="CTA Badge Icon"
                value={ctaBadgeIcon}
                onChange={setCtaBadgeIcon}
                defaultIcon="fa-solid fa-sparkles"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-800 mb-1.5">CTA Headline</label>
              <input
                type="text"
                value={ctaTitle}
                onChange={(e) => setCtaTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-bold border border-slate-300 rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-800 mb-1.5">CTA Description</label>
              <textarea
                rows={2}
                value={ctaDescription}
                onChange={(e) => setCtaDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-medium border border-slate-300 rounded-xl outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Primary Button</label>
                <input
                  type="text"
                  value={ctaBtnText}
                  onChange={(e) => setCtaBtnText(e.target.value)}
                  className="w-full px-3 py-2 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-800 mb-1">Primary Link</label>
                <input
                  type="text"
                  value={ctaBtnLink}
                  onChange={(e) => setCtaBtnLink(e.target.value)}
                  className="w-full px-3 py-2 bg-white text-slate-900 font-mono border border-slate-300 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-800 mb-1">Secondary Button</label>
                <input
                  type="text"
                  value={ctaSecondaryText}
                  onChange={(e) => setCtaSecondaryText(e.target.value)}
                  className="w-full px-3 py-2 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-800 mb-1">Secondary Link</label>
                <input
                  type="text"
                  value={ctaSecondaryLink}
                  onChange={(e) => setCtaSecondaryLink(e.target.value)}
                  className="w-full px-3 py-2 bg-white text-slate-900 font-mono border border-slate-300 rounded-xl outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {galleryTabs.map((tab) => {
              const isSelected = tab.id === (tabForm?.id || selectedTabId);
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedTabId(tab.id);
                    setTabForm({ ...tab });
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-all ${
                    isSelected
                      ? "bg-[#1c2a5a] text-white shadow-md shadow-blue-950/20"
                      : "bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm"
                  }`}
                >
                  <i className={`${tabIcons[tab.id] || "fa-solid fa-folder-open"} ${isSelected ? "text-[#ff5b0a]" : "text-slate-400"}`}></i>
                  <span>{tab.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>
                    {tab.items?.length || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Form */}
          {tabForm ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex-1 max-w-md">
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    <i className="fa-solid fa-tag text-[#ff5b0a] mr-1.5"></i>
                    Category Tab Display Name
                  </label>
                  <input
                    type="text"
                    value={tabForm.name}
                    onChange={(e) => setTabForm({ ...tabForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white text-slate-900 font-bold text-sm border border-slate-300 rounded-xl focus:border-[#ff5b0a] focus:ring-4 focus:ring-orange-500/15 shadow-sm outline-none transition-all"
                    placeholder="Category Name"
                  />
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const newItem: GalleryItem = {
                        id: `item-${Date.now()}`,
                        title: "New Comparison Pair",
                        beforeSrc: "",
                        beforeAlt: "Before",
                        afterSrc: "",
                        afterAlt: "After",
                      };
                      setTabForm({
                        ...tabForm,
                        items: [...(tabForm.items || []), newItem],
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-orange-50 text-[#ff5b0a] border border-orange-200 hover:bg-orange-100 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    <i className="fa-solid fa-plus"></i> Add Comparison Pair
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition-all"
                  >
                    <i className="fa-solid fa-trash-can mr-1"></i> Delete Tab
                  </button>
                </div>
              </div>

              {/* Items Grid */}
              <div className="space-y-6">
                {tabForm.items?.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-5 sm:p-6 border border-slate-200 rounded-2xl bg-slate-50/70 hover:border-orange-300 hover:bg-slate-50 transition-all space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-pink-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...tabForm.items];
                            updated[idx].title = e.target.value;
                            setTabForm({ ...tabForm, items: updated });
                          }}
                          className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900 w-72 focus:border-[#ff5b0a] focus:ring-4 focus:ring-orange-500/15 shadow-sm outline-none transition-all"
                          placeholder="Comparison Title"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setTabForm({
                            ...tabForm,
                            items: tabForm.items.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-red-500 hover:text-red-700 text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <i className="fa-solid fa-trash-can"></i> Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                      {/* Before */}
                      <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-slate-800 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Before Editing
                          </span>
                          <ImageUploadButton
                            folder="gallery"
                            label="Upload"
                            currentValue={item.beforeSrc}
                            onUploadSuccess={(url) => {
                              const updated = [...tabForm.items];
                              updated[idx].beforeSrc = url;
                              setTabForm({ ...tabForm, items: updated });
                            }}
                          />
                        </div>
                        <div className="w-full aspect-video min-h-[140px] max-h-52 bg-slate-900 border border-slate-300 rounded-xl overflow-hidden flex items-center justify-center p-2 shadow-inner">
                          {item.beforeSrc ? (
                            <img src={item.beforeSrc} alt="Before" className="max-h-full max-w-full object-contain" />
                          ) : (
                            <span className="text-slate-400 font-medium">No Image</span>
                          )}
                        </div>
                        <input
                          type="text"
                          value={item.beforeSrc}
                          onChange={(e) => {
                            const updated = [...tabForm.items];
                            updated[idx].beforeSrc = e.target.value;
                            setTabForm({ ...tabForm, items: updated });
                          }}
                          className="w-full px-3 py-2 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl focus:border-[#ff5b0a] focus:ring-4 focus:ring-orange-500/15 shadow-sm outline-none transition-all"
                          placeholder="Before Image URL"
                        />
                      </div>

                      {/* After */}
                      <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-slate-800 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> After Editing
                          </span>
                          <ImageUploadButton
                            folder="gallery"
                            label="Upload"
                            currentValue={item.afterSrc}
                            onUploadSuccess={(url) => {
                              const updated = [...tabForm.items];
                              updated[idx].afterSrc = url;
                              setTabForm({ ...tabForm, items: updated });
                            }}
                          />
                        </div>
                        <div className="w-full aspect-video min-h-[140px] max-h-52 bg-slate-900 border border-slate-300 rounded-xl overflow-hidden flex items-center justify-center p-2 shadow-inner">
                          {item.afterSrc ? (
                            <img src={item.afterSrc} alt="After" className="max-h-full max-w-full object-contain" />
                          ) : (
                            <span className="text-slate-400 font-medium">No Image</span>
                          )}
                        </div>
                        <input
                          type="text"
                          value={item.afterSrc}
                          onChange={(e) => {
                            const updated = [...tabForm.items];
                            updated[idx].afterSrc = e.target.value;
                            setTabForm({ ...tabForm, items: updated });
                          }}
                          className="w-full px-3 py-2 bg-white text-slate-900 font-semibold border border-slate-300 rounded-xl focus:border-[#ff5b0a] focus:ring-4 focus:ring-orange-500/15 shadow-sm outline-none transition-all"
                          placeholder="After Image URL"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Save Bar */}
              <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <i className="fa-solid fa-circle-info text-[#ff5b0a]"></i>
                  <span>Save updates to publish this gallery category live.</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSave()}
                  disabled={saving}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#ff5b0a] to-orange-500 hover:from-[#e04f05] hover:to-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <i className={`fa-solid ${saving ? "fa-spinner fa-spin" : "fa-floppy-disk"}`}></i>
                  <span>{saving ? "Saving Changes..." : `Save ${tabForm.name}`}</span>
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
