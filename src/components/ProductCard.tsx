"use client";

import React from "react";
import Link from "next/link";
import { Factory, MessageCircle, Snowflake, Zap } from "lucide-react";
import { BRAND } from "@/config/brand";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale, Product } from "@/types";

export function ProductCard({
  product,
  locale,
  dict,
  zaloUrl = BRAND.zaloUrl,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  zaloUrl?: string;
}) {
  const name = locale === "en" ? product.name_en : product.name_vi;

  const tempBadgeClass =
    product.tempMode === "freezer"
      ? "bg-brand-50 text-brand-700 border-brand-200"
      : product.tempMode === "dual"
      ? "bg-indigo-50 text-indigo-700 border-indigo-200"
      : product.tempMode === "specialty"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : "bg-sky-50 text-sky-700 border-sky-200";

  return (
    <article className="group bg-white rounded-xl border border-steel-200/90 hover:border-brand-500 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_rgba(1,85,129,0.12)] transition-all flex flex-col overflow-hidden">
      <Link
        href={`/${locale}/products/${product.slug}`}
        className="relative bg-white p-5 pt-12 aspect-square flex items-center justify-center border-b border-steel-100 overflow-hidden"
      >
        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
          <span className="spec-mono text-[11px] font-bold bg-steel-900 text-white px-2.5 py-0.5 rounded">
            {product.model}
          </span>
        </div>
        <div className="absolute top-3 right-3 z-10">
          <span
            className={`spec-mono text-[11px] font-semibold px-2.5 py-0.5 rounded border inline-flex items-center gap-1 ${tempBadgeClass}`}
          >
            <Snowflake className="w-3 h-3" />
            {product.tempRange}
          </span>
        </div>
        <img
          src={product.image}
          alt={name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <Link
          href={`/${locale}/products/${product.slug}`}
          className="font-bold text-steel-900 group-hover:text-brand-600 transition line-clamp-2 text-[15px] leading-snug min-h-[42px]"
        >
          {name}
        </Link>

        {/* Key Engineering Spec Matrix */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs bg-surface-canvas rounded-lg p-3 border border-steel-200/80">
          <div>
            <span className="text-steel-600 font-semibold block text-[10px] uppercase">
              {locale === "en" ? "Dimensions" : "Kích thước"}
            </span>
            <span className="font-semibold text-steel-800 spec-mono">{product.dimensions}</span>
          </div>
          <div>
            <span className="text-steel-600 font-semibold block text-[10px] uppercase">
              {locale === "en" ? "Capacity" : "Dung tích"}
            </span>
            <span className="font-semibold text-steel-800 spec-mono">
              {locale === "en"
                ? product.capacityDisplay_en ||
                  `${product.capacityLiters}L · ${product.doorCount} ${dict.productDetail.doorsSuffix}`
                : product.capacityDisplay_vi ||
                  `${product.capacityLiters}L · ${product.doorCount} ${dict.productDetail.doorsSuffix}`}
            </span>
          </div>
          <div>
            <span className="text-steel-600 font-semibold block text-[10px] uppercase">
              {locale === "en" ? "Power" : "Công suất"}
            </span>
            <span className="font-semibold text-steel-800 spec-mono inline-flex items-center gap-0.5">
              <Zap className="w-3 h-3 text-brand-500" />
              {product.totalPower}
            </span>
          </div>
          <div>
            <span className="text-steel-600 font-semibold block text-[10px] uppercase">
              {locale === "en" ? "Refrigerant" : "Môi chất"}
            </span>
            <span className="font-semibold text-steel-800 spec-mono">
              {product.refrigerantVoltage.split("|")[0].trim()}
            </span>
          </div>
        </div>

        {/* Factory Origin + Technical Contact CTA Row (Showcase Mode) */}
        <div className="mt-auto pt-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-brand-700 inline-flex items-center gap-1">
              <Factory className="w-3.5 h-3.5 text-brand-500 shrink-0" />
              {dict.catalog.factoryBadge}
            </span>
            <a
              href={zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-steel-600 hover:text-brand-600 inline-flex items-center gap-1 shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-brand-500" />
              {dict.catalog.zaloQuick}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/${locale}/products/${product.slug}`}
              className="min-h-[42px] inline-flex items-center justify-center text-xs font-bold py-2 px-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white transition"
            >
              {dict.catalog.viewSpecs}
            </Link>
            <Link
              href={`/${locale}/contact?model=${encodeURIComponent(product.model)}`}
              className="min-h-[42px] inline-flex items-center justify-center text-xs font-bold py-2 px-2.5 rounded-lg border border-steel-300 text-steel-700 hover:border-brand-500 hover:text-brand-600 transition"
            >
              {dict.catalog.contactConsult}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
