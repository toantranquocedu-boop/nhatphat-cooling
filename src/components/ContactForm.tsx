"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/types";

export function ContactForm({
  locale,
  dict,
  initialModel,
}: {
  locale: Locale;
  dict: Dictionary;
  initialModel?: string;
}) {
  const defaultNotes = initialModel
    ? locale === "en"
      ? `I would like technical details and installation advice for model ${initialModel}.`
      : `Tôi muốn tìm hiểu thêm thông số kỹ thuật và tư vấn lắp đặt cho model ${initialModel}.`
    : "";

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [specNotes, setSpecNotes] = useState(defaultNotes);
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/oem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "general",
          customerName,
          phone,
          email,
          company,
          specNotes,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.contactForm.errorGeneric);
      } else {
        setRefCode(data.inquiry?.code || "NP-CONTACT");
        setCustomerName("");
        setPhone("");
        setEmail("");
        setCompany("");
        setSpecNotes("");
      }
    } catch {
      setError(dict.contactForm.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  if (refCode) {
    return (
      <div className="bg-status-success-bg border border-status-success-border rounded-xl p-6 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-status-success-text mx-auto" />
        <h3 className="font-bold text-steel-900">{dict.oemPage.successTitle}</h3>
        <p className="text-xs spec-mono text-brand-700 font-bold">
          {dict.contactForm.refCode}: {refCode}
        </p>
        <p className="text-sm text-steel-600">{dict.oemPage.successDesc}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-lg bg-status-danger-bg border border-status-danger-border text-xs text-status-danger-text">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1">
            {dict.contactForm.nameLabel}
          </label>
          <input
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full min-h-[42px] rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1">
            {dict.contactForm.phoneLabel}
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[42px] rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1">
            {dict.contactForm.emailLabel}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[42px] rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1">
            {dict.contactForm.companyLabel}
          </label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full min-h-[42px] rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-steel-700 mb-1">
          {dict.contactForm.notesLabel}
        </label>
        <textarea
          required
          rows={4}
          value={specNotes}
          onChange={(e) => setSpecNotes(e.target.value)}
          placeholder={dict.contactForm.notesPlaceholder}
          className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm focus:border-brand-500 outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full min-h-[44px] bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold py-3 rounded-lg transition shadow-sm"
      >
        {submitting ? dict.contactForm.submitting : dict.contactPage.submitBtn}
      </button>
    </form>
  );
}
