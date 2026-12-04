"use client";

import React, { useState } from "react";
import { CheckCircle2, Factory, Handshake, Building2 } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale, OemInquiryType } from "@/types";

export function OemInquiryForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [inquiryType, setInquiryType] = useState<OemInquiryType>("oem-custom");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [province, setProvince] = useState("");
  const [estimatedVolume, setEstimatedVolume] = useState("");
  const [specNotes, setSpecNotes] = useState("");
  const [attachmentRef, setAttachmentRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refCode, setRefCode] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/oem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          customerName,
          phone,
          email,
          company,
          province,
          estimatedVolume,
          specNotes,
          attachmentRef,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.contactForm.errorGeneric);
      } else {
        setRefCode(data.inquiry?.code || "OEM-NP");
        setCustomerName("");
        setPhone("");
        setEmail("");
        setCompany("");
        setProvince("");
        setEstimatedVolume("");
        setSpecNotes("");
        setAttachmentRef("");
      }
    } catch {
      setError(dict.contactForm.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  if (refCode) {
    return (
      <div className="bg-white rounded-2xl border border-status-success-border p-8 text-center space-y-4 shadow-sm">
        <div className="w-14 h-14 rounded-full bg-status-success-bg text-status-success-text flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-steel-900">{dict.oemPage.successTitle}</h3>
        <div className="inline-block bg-brand-50 text-brand-700 border border-brand-200 px-4 py-1.5 rounded-full text-sm font-bold spec-mono">
          {dict.contactForm.refCode}: {refCode}
        </div>
        <p className="text-sm text-steel-600 max-w-lg mx-auto">{dict.oemPage.successDesc}</p>
        <button
          type="button"
          onClick={() => setRefCode(null)}
          className="text-sm font-bold text-brand-600 hover:underline"
        >
          {locale === "en" ? "Submit another inquiry" : "Gửi thêm yêu cầu khác"}
        </button>
      </div>
    );
  }

  const tabs: { id: OemInquiryType; label: string; icon: React.ReactNode }[] = [
    {
      id: "oem-custom",
      label: dict.oemPage.inquiryTypes["oem-custom"],
      icon: <Factory className="w-4 h-4" />,
    },
    {
      id: "dealer",
      label: dict.oemPage.inquiryTypes.dealer,
      icon: <Handshake className="w-4 h-4" />,
    },
    {
      id: "project",
      label: dict.oemPage.inquiryTypes.project,
      icon: <Building2 className="w-4 h-4" />,
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-steel-200 p-6 sm:p-8 shadow-lg space-y-6"
    >
      {/* Categorized Inquiry Type Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setInquiryType(t.id)}
            className={`flex items-center gap-2.5 p-3.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition ${
              inquiryType === t.id
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-steel-200 bg-steel-50 text-steel-700 hover:border-steel-300"
            }`}
          >
            <span className={inquiryType === t.id ? "text-brand-600" : "text-steel-400"}>
              {t.icon}
            </span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-status-danger-bg border border-status-danger-border text-xs text-status-danger-text">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.contactForm.nameLabel}
          </label>
          <input
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.contactForm.phoneLabel}
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.contactForm.emailLabel}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.contactForm.companyLabel}
          </label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.contactForm.provinceLabel}
          </label>
          <input
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1.5">
            {dict.oemPage.volumeLabel}
          </label>
          <input
            value={estimatedVolume}
            onChange={(e) => setEstimatedVolume(e.target.value)}
            placeholder={dict.oemPage.volumePlaceholder}
            className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-steel-700 mb-1.5">
          {dict.oemPage.specNotesLabel}
        </label>
        <textarea
          required
          rows={4}
          value={specNotes}
          onChange={(e) => setSpecNotes(e.target.value)}
          placeholder={dict.oemPage.specNotesPlaceholder}
          className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-steel-700 mb-1.5">
          {dict.oemPage.attachmentLabel}
        </label>
        <input
          type="url"
          value={attachmentRef}
          onChange={(e) => setAttachmentRef(e.target.value)}
          placeholder={dict.oemPage.attachmentPlaceholder}
          className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold px-8 py-3.5 rounded-lg transition shadow-md"
      >
        {submitting ? dict.contactForm.submitting : dict.oemPage.submitBtn}
      </button>
    </form>
  );
}
