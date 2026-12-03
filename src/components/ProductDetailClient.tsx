"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { BRAND, DEFAULT_SITE_SETTINGS } from "@/config/brand";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale, Product, SiteSettings } from "@/types";

export function ProductDetailClient({
  product,
  locale,
  dict,
  settings = DEFAULT_SITE_SETTINGS,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  settings?: SiteSettings;
}) {
  const [tab, setTab] = useState<"design" | "operation" | "policy">("design");

  const designBullets =
    locale === "en" ? product.designHighlights_en : product.designHighlights_vi;
  const opBullets =
    locale === "en" ? product.operationFeatures_en : product.operationFeatures_vi;
  const policies = BRAND.policies[locale];

  return (
    <div className="space-y-10">
      {/* Direct Technical Consultation Card (No Cart / No Price) */}
      <div className="bg-surface-canvas border border-steel-200 rounded-xl p-5 space-y-4">
        <div>
          <p className="text-lg font-extrabold text-brand-700">
            {dict.productDetail.consultTitle}
          </p>
          <p className="text-xs text-steel-600 mt-1 leading-relaxed">
            {dict.productDetail.consultNote}
          </p>
        </div>

        <a
          href={`tel:${settings.hotlineRaw}`}
          className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-3 rounded-lg transition shadow-md spec-mono"
        >
          <PhoneCall className="w-5 h-5 text-sky-200" />
          {dict.productDetail.callHotline}: {settings.hotlineDisplay}
        </a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[42px] inline-flex items-center justify-center gap-2 border-2 border-brand-500 text-brand-700 hover:bg-brand-50 font-bold py-2.5 px-4 rounded-lg text-sm transition"
          >
            <MessageCircle className="w-4 h-4" />
            {dict.productDetail.chatZalo}
          </a>
          <Link
            href={`/${locale}/contact?model=${encodeURIComponent(product.model)}`}
            className="min-h-[42px] inline-flex items-center justify-center gap-2 bg-steel-900 hover:bg-steel-800 text-white font-bold py-2.5 px-4 rounded-lg text-sm transition"
          >
            <Mail className="w-4 h-4 text-ice-400" />
            {dict.productDetail.contactBtn}
          </Link>
        </div>
      </div>

      {/* Optional Talos Dispensing Accessories (Beer Line) */}
      {product.accessories && product.accessories.length > 0 && (
        <div className="bg-white border border-steel-200 rounded-xl overflow-hidden shadow-sm">
          <div className="bg-[#EDF3F8] border-b border-steel-200 px-5 py-3 flex items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-brand-700">
              {dict.productDetail.accessoriesTitle}
            </h3>
            <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-brand-100 text-brand-700">
              {dict.productDetail.accessoriesOptionalBadge}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-steel-50 text-xs uppercase text-steel-500 border-b border-steel-200">
                <tr>
                  <th className="text-left px-5 py-2.5 font-bold">
                    {dict.productDetail.accessoriesColItem}
                  </th>
                  <th className="text-center px-4 py-2.5 font-bold w-24">
                    {dict.productDetail.accessoriesColQty}
                  </th>
                  <th className="text-right px-5 py-2.5 font-bold">
                    {dict.productDetail.accessoriesColStatus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-steel-100">
                {product.accessories.map((acc, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-steel-50/40"}>
                    <td className="px-5 py-2.5 font-medium text-steel-800">
                      {locale === "en" ? acc.name_en : acc.name_vi}
                    </td>
                    <td className="px-4 py-2.5 text-center font-bold text-steel-900 spec-mono">
                      {acc.qty}
                    </td>
                    <td className="px-5 py-2.5 text-right text-xs font-semibold text-brand-600">
                      {dict.productDetail.accessoriesOptionalBadge}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-steel-50 border-t border-steel-200 px-5 py-3 text-xs text-steel-600">
            {dict.productDetail.accessoriesNote}
          </div>
        </div>
      )}

      {/* Interactive Detailed Technical Tabs */}
      <div className="bg-white border border-steel-200 rounded-xl overflow-hidden shadow-sm">
        <div className="flex flex-wrap border-b border-steel-200 bg-steel-50">
          {(
            [
              { id: "design", label: dict.productDetail.tabs.design },
              { id: "operation", label: dict.productDetail.tabs.operation },
              { id: "policy", label: dict.productDetail.tabs.policy },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-5 py-3.5 text-sm font-bold border-b-2 transition ${
                tab === t.id
                  ? "border-brand-500 text-brand-600 bg-white"
                  : "border-transparent text-steel-600 hover:text-steel-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === "design" && (
            <ul className="space-y-3">
              {designBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-steel-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {tab === "operation" && (
            <div className="space-y-6">
              <ul className="space-y-3">
                {opBullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-steel-700 leading-relaxed">
                    <Wrench className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {((locale === "en" ? product.operationGuide_en : product.operationGuide_vi)?.length ?? 0) > 0 && (
                <div className="bg-steel-50 rounded-xl border border-steel-200 p-4 space-y-3">
                  <h4 className="font-bold text-sm text-brand-700">
                    {dict.productDetail.operationGuideTitle}
                  </h4>
                  <ol className="space-y-2">
                    {(locale === "en" ? product.operationGuide_en : product.operationGuide_vi)!.map(
                      (step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-steel-700 leading-relaxed"
                        >
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-500 text-white text-[11px] font-bold shrink-0 mt-0.5 spec-mono">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      )
                    )}
                  </ol>
                </div>
              )}
            </div>
          )}

          {tab === "policy" && (
            <div className="space-y-5">
              {((locale === "en" ? product.warrantyNote_en : product.warrantyNote_vi)?.length ?? 0) > 0 && (
                <div className="bg-brand-50/70 rounded-xl p-4 border border-brand-200 space-y-2">
                  <h4 className="font-bold text-brand-800 text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-600" />
                    {dict.productDetail.policyWarrantyTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-steel-700 leading-relaxed list-disc pl-4">
                    {(locale === "en" ? product.warrantyNote_en : product.warrantyNote_vi)!.map(
                      (note, idx) => (
                        <li key={idx}>{note}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-steel-50 rounded-xl p-4 border border-steel-100 space-y-2">
                  <h4 className="font-bold text-steel-900 text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-500" />
                    {dict.productDetail.policyWarrantyTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-steel-600 leading-relaxed list-disc pl-4">
                    {policies.warranty.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-steel-50 rounded-xl p-4 border border-steel-100 space-y-2">
                  <h4 className="font-bold text-steel-900 text-sm flex items-center gap-2">
                    <Truck className="w-4 h-4 text-brand-500" />
                    {dict.productDetail.policySupportTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-steel-600 leading-relaxed list-disc pl-4">
                    {policies.support.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
