"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Filter, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/seed-products";
import { ProductCard } from "./ProductCard";
import type { Dictionary } from "@/i18n/dictionaries";
import type { CategorySlug, CoolingType, DoorType, Locale, Product, TempMode } from "@/types";

export function ProductCatalogClient({
  products,
  locale,
  dict,
  initialCategory,
  initialQuery,
  zaloUrl,
}: {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
  initialCategory?: string;
  initialQuery?: string;
  zaloUrl?: string;
}) {
  const [search, setSearch] = useState(initialQuery || "");
  const [category, setCategory] = useState<CategorySlug | "all">(
    (CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : "all") as
      | CategorySlug
      | "all"
  );
  const [tempMode, setTempMode] = useState<TempMode | "all">("all");
  const [doorType, setDoorType] = useState<DoorType | "all">("all");
  const [doorCount, setDoorCount] = useState<number | "all">("all");
  const [capacityRange, setCapacityRange] = useState<string>("all");
  const [coolingType, setCoolingType] = useState<CoolingType | "all">("all");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params (?category=... & ?q=...) when navigating from Header dropdown or Search bar
  useEffect(() => {
    const nextCat = (
      CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : "all"
    ) as CategorySlug | "all";
    setCategory(nextCat);
    setTempMode("all");
    setDoorType("all");
    setDoorCount("all");
    setCapacityRange("all");
    setCoolingType("all");
  }, [initialCategory]);

  useEffect(() => {
    setSearch(initialQuery || "");
  }, [initialQuery]);

  const resetAll = () => {
    setSearch("");
    setCategory("all");
    setTempMode("all");
    setDoorType("all");
    setDoorCount("all");
    setCapacityRange("all");
    setCoolingType("all");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (tempMode !== "all" && p.tempMode !== tempMode) return false;
      if (doorType !== "all" && p.doorType !== doorType) return false;
      if (doorCount !== "all" && p.doorCount !== doorCount) return false;
      if (coolingType !== "all" && p.coolingType !== coolingType) return false;

      if (capacityRange === "under300" && p.capacityLiters >= 300) return false;
      if (capacityRange === "300to600" && (p.capacityLiters < 300 || p.capacityLiters > 600))
        return false;
      if (capacityRange === "600to1200" && (p.capacityLiters <= 600 || p.capacityLiters > 1200))
        return false;
      if (capacityRange === "over1200" && p.capacityLiters <= 1200) return false;

      if (q) {
        const hay =
          `${p.model} ${p.name_vi} ${p.name_en} ${p.dimensions} ${p.capacityLiters}l ${p.tempRange} ${p.compressor}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, search, category, tempMode, doorType, doorCount, capacityRange, coolingType]);

  const activeFilterCount = [
    category !== "all",
    tempMode !== "all",
    doorType !== "all",
    doorCount !== "all",
    capacityRange !== "all",
    coolingType !== "all",
    search.trim().length > 0,
  ].filter(Boolean).length;

  const filterPanel = (
    <div className="space-y-5 text-sm">
      {/* Category */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.category}
        </label>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`w-full min-h-[40px] text-left px-3 py-2 rounded-lg font-medium transition flex items-center justify-between ${
              category === "all"
                ? "bg-brand-500 text-white shadow-sm"
                : "bg-surface-canvas text-steel-700 hover:bg-surface-subtle hover:text-brand-700"
            }`}
          >
            <span>{dict.catalog.allCategories}</span>
            <span className="spec-mono text-xs opacity-80">{products.length}</span>
          </button>
          {CATEGORIES.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={`w-full min-h-[40px] text-left px-3 py-2 rounded-lg font-medium transition flex items-center justify-between ${
                  category === c.slug
                    ? "bg-brand-500 text-white shadow-sm"
                    : "bg-surface-canvas text-steel-700 hover:bg-surface-subtle hover:text-brand-700"
                }`}
              >
                <span className="truncate pr-2">{locale === "en" ? c.name_en : c.name_vi}</span>
                <span className="spec-mono text-xs opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Temp Mode */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.tempMode}
        </label>
        <select
          value={tempMode}
          onChange={(e) => setTempMode(e.target.value as TempMode | "all")}
          className="w-full min-h-[40px] rounded-lg border border-steel-300 bg-white px-3 py-2 text-sm focus:border-brand-500 outline-none"
        >
          <option value="all">{dict.catalog.allTempModes}</option>
          <option value="freezer">{dict.catalog.tempModes.freezer}</option>
          <option value="chiller">{dict.catalog.tempModes.chiller}</option>
          <option value="dual">{dict.catalog.tempModes.dual}</option>
          <option value="specialty">{dict.catalog.tempModes.specialty}</option>
        </select>
      </div>

      {/* Capacity */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.capacity}
        </label>
        <select
          value={capacityRange}
          onChange={(e) => setCapacityRange(e.target.value)}
          className="w-full min-h-[40px] rounded-lg border border-steel-300 bg-white px-3 py-2 text-sm focus:border-brand-500 outline-none"
        >
          <option value="all">{dict.catalog.allCapacities}</option>
          <option value="under300">{dict.catalog.capRanges.under300}</option>
          <option value="300to600">{dict.catalog.capRanges.from300to600}</option>
          <option value="600to1200">{dict.catalog.capRanges.from600to1200}</option>
          <option value="over1200">{dict.catalog.capRanges.over1200}</option>
        </select>
      </div>

      {/* Door Count */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.doorCount}
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {(["all", 1, 2, 3, 4, 6] as const).map((n) => (
            <button
              key={String(n)}
              type="button"
              onClick={() => setDoorCount(n)}
              className={`min-h-[38px] py-1.5 px-2 rounded-lg text-xs font-bold border transition spec-mono ${
                doorCount === n
                  ? "bg-brand-500 text-white border-brand-500"
                  : "bg-white text-steel-700 border-steel-200 hover:border-brand-400"
              }`}
            >
              {n === "all" ? dict.catalog.allDoors : `${n} ${dict.productDetail.doorsSuffix}`}
            </button>
          ))}
        </div>
      </div>

      {/* Door Type */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.doorType}
        </label>
        <select
          value={doorType}
          onChange={(e) => setDoorType(e.target.value as DoorType | "all")}
          className="w-full min-h-[40px] rounded-lg border border-steel-300 bg-white px-3 py-2 text-sm focus:border-brand-500 outline-none"
        >
          <option value="all">{dict.catalog.allDoorTypes}</option>
          <option value="inox">{dict.catalog.doorTypes.inox}</option>
          <option value="glass-low-e">{dict.catalog.doorTypes["glass-low-e"]}</option>
          <option value="sliding-glass">{dict.catalog.doorTypes["sliding-glass"]}</option>
        </select>
      </div>

      {/* Cooling Type */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-steel-600 mb-2">
          {dict.catalog.coolingType}
        </label>
        <select
          value={coolingType}
          onChange={(e) => setCoolingType(e.target.value as CoolingType | "all")}
          className="w-full min-h-[40px] rounded-lg border border-steel-300 bg-white px-3 py-2 text-sm focus:border-brand-500 outline-none"
        >
          <option value="all">{dict.catalog.allCooling}</option>
          <option value="fan">{dict.catalog.coolingTypes.fan}</option>
          <option value="direct">{dict.catalog.coolingTypes.direct}</option>
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-red-200 bg-red-50 text-red-700 font-semibold text-xs hover:bg-red-100 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {dict.catalog.resetFilters}
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Search & Mobile Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-xl border border-steel-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.catalog.searchPlaceholder}
            className="w-full min-h-[42px] pl-10 pr-4 py-2.5 rounded-lg border border-steel-200 bg-surface-canvas focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none text-sm"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          <p className="text-sm text-steel-600">
            {dict.catalog.showingCount}{" "}
            <strong className="text-steel-900 spec-mono">{filtered.length}</strong> /{" "}
            <span className="spec-mono">{products.length}</span>
          </p>

          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 bg-steel-900 text-white text-xs font-bold px-3.5 py-2.5 rounded-lg"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {dict.catalog.filterTitle}
            {activeFilterCount > 0 && (
              <span className="bg-ice-400 text-steel-950 rounded-full px-1.5 spec-mono">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 bg-white rounded-xl border border-steel-200 p-5 shadow-sm lg:sticky lg:top-28 ${
            mobileFilterOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-steel-900 pb-3 mb-4 border-b border-steel-200">
            <Filter className="w-4 h-4 text-brand-500" />
            <span>{dict.catalog.filterTitle}</span>
          </div>
          {filterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-dashed border-steel-300 p-12 text-center space-y-4">
              <p className="text-steel-600 max-w-md mx-auto">{dict.catalog.noResults}</p>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition"
              >
                <RotateCcw className="w-4 h-4" />
                {dict.catalog.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  dict={dict}
                  zaloUrl={zaloUrl}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
