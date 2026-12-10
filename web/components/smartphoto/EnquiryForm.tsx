"use client";

import React, { useState } from "react";
import { normalizeFaIcon } from "@/lib/icons";

export interface EnquiryFormProps {
  initialData?: {
    badge?: string;
    heading?: string;
    subtitle?: string;
    buttonText?: string;
    buttonIcon?: string;
    uploadIcon?: string;
    successIcon?: string;
    successHeading?: string;
    successMessage?: string;
    securityNote?: string;
    scopeTags?: string[];
  };
}

const defaultScopeTags = [
  "Real Estate HDR",
  "Clipping Path",
  "Portrait Retouching",
  "Wedding Post-Processing",
  "E-Commerce Catalog",
];

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ initialData }) => {
  const badge = initialData?.badge || "Fast Turnaround Guarantee";
  const heading = initialData?.heading || "Get Your Free Quote & 5 Sample Edits";
  const subtitle =
    initialData?.subtitle ||
    "Tell us about your shoot volume, deadlines, and requirements. We will tailor a dedicated workflow for your studio.";
  const buttonText = initialData?.buttonText || "Submit Free Trial Request";
  const buttonIcon = initialData?.buttonIcon || "fa-solid fa-arrow-right";
  const uploadIcon = initialData?.uploadIcon || "fa-solid fa-cloud-arrow-up";
  const successIcon = initialData?.successIcon || "fa-solid fa-check";
  const successHeading = initialData?.successHeading || "Request Received!";
  const successMessage =
    initialData?.successMessage ||
    "Thank you for contacting One Nine. Our senior post-production lead will review your files and get back to you with calibrated samples within 12 hours.";
  const securityNote =
    initialData?.securityNote ||
    "Under strict bilateral NDA. We never share or publish your images.";
  const scopeTags =
    initialData?.scopeTags && initialData.scopeTags.length > 0
      ? initialData.scopeTags
      : defaultScopeTags;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    requirements: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Please enter your name";
    if (!formData.email.trim() || !formData.email.includes("@")) {
      errs.email = "Please enter a valid work email";
    }
    if (!formData.phone.trim()) errs.phone = "Please enter your phone number";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="enquiry" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative subtle ambient circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#331638]/[0.06] to-[#6B3278]/[0.05] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-header">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase tracking-widest text-[#331638] bg-[#F4EFF6] border border-[#E2D6E7] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#331638] animate-pulse" />
            <span>{badge}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B0B1E] tracking-tight leading-tight">
            {heading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5C4D61]">
            {subtitle}
          </p>
        </div>

        {/* Lead Capture Card */}
        <div className="max-w-2xl mx-auto reveal">
          {submitted ? (
            <div className="bg-white/95 backdrop-blur-xl border border-emerald-200 rounded-2xl p-10 sm:p-12 shadow-2xl text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-5 border border-emerald-200 shadow-sm">
                <i className={normalizeFaIcon(successIcon, "fa-solid fa-check")} />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {successHeading}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto mb-8">
                {successMessage}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: "",
                    email: "",
                    phone: "",
                    requirements: "",
                  });
                  setSelectedFile(null);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <span>Send Another Enquiry</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E2DAE6] rounded-2xl overflow-hidden shadow-[0_22px_60px_-20px_rgba(27,11,30,0.16)]"
            >
              {/* Industrial Telemetry Strip */}
              <div className="bg-[#1B0B1E] text-white px-6 sm:px-10 py-3.5 flex items-center justify-between border-b border-[#331638]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#E9D5FF]">
                  INTAKE // PILOT REQUEST
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  12H SLA ACTIVE
                </span>
              </div>

              <div className="p-8 sm:p-10 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder-slate-400 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    errors.fullName
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-[#E5DCE8] focus:border-[#331638] focus:ring-[#331638]/15"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-500 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="sarah@studio.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder-slate-400 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? "border-rose-400 focus:ring-rose-200"
                        : "border-[#E5DCE8] focus:border-[#331638] focus:ring-[#331638]/15"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder-slate-400 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? "border-rose-400 focus:ring-rose-200"
                        : "border-[#E5DCE8] focus:border-[#331638] focus:ring-[#331638]/15"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-500 font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Project Scope &amp; Requirements
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {scopeTags.map((tag) => {
                    const isSelected = formData.requirements.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            requirements: prev.requirements.includes(tag)
                              ? prev.requirements
                              : prev.requirements
                              ? `${prev.requirements}, ${tag}`
                              : `${tag} — `,
                          }))
                        }
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all active:scale-[0.97] ${
                          isSelected
                            ? "bg-[#331638] text-white border-[#331638] shadow-2xs"
                            : "bg-[#FAF8FB] text-[#5C4D61] border-[#E5DCE8] hover:border-[#331638]/40 hover:text-[#331638]"
                        }`}
                      >
                        + {tag}
                      </button>
                    );
                  })}
                </div>
                <textarea
                  rows={3}
                  placeholder="e.g. 500 catalog photos/week, pure white background, drop shadow, 24h turnaround..."
                  value={formData.requirements}
                  onChange={(e) =>
                    setFormData({ ...formData, requirements: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-[#E5DCE8] text-sm text-[#1B0B1E] placeholder-slate-400 bg-[#FAF8FB]/70 focus:bg-white focus:border-[#331638] focus:outline-none focus:ring-2 focus:ring-[#331638]/15 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Attach Sample Images (Optional)
                </label>
                <label
                  htmlFor="sample-file"
                  className="group industrial-card w-full flex items-center justify-center gap-3 p-4 rounded-xl border-2 border-dashed border-[#E2DAE6] hover:border-[#331638] bg-[#FAF8FB] hover:bg-[#F7F1F8]/60 cursor-pointer transition-all"
                >
                  <span className="industrial-icon-socket w-9 h-9 rounded-lg bg-[#F4EFF6] border border-[#E2D6E7] text-[#331638] group-hover:bg-[#331638] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <i className={`${normalizeFaIcon(uploadIcon, "fa-solid fa-cloud-arrow-up")} text-sm text-[#331638] group-hover:text-white transition-colors`} />
                  </span>
                  <span className="text-xs font-semibold text-slate-700">
                    {selectedFile
                      ? selectedFile.name
                      : "Drag & drop or browse raw image files (Max 50MB)"}
                  </span>
                  <input
                    id="sample-file"
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedFile(e.target.files[0]);
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#331638] via-[#4A2052] to-[#6B3278] hover:from-[#4A2052] hover:to-[#7B398A] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#331638]/25 hover:shadow-[#331638]/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Submitting Request...</span>
                ) : (
                  <>
                    <span>{buttonText}</span>
                    <i className={`${normalizeFaIcon(buttonIcon, "fa-solid fa-arrow-right")} text-[10px]`} />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] font-mono text-slate-500 flex items-center justify-center gap-1.5">
                <i className="fa-solid fa-lock text-[#331638] text-[10px]" />
                <span>{securityNote}</span>
              </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
