"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Globe, Menu, PhoneCall, Search, X } from "lucide-react";
import { BRAND, DEFAULT_SITE_SETTINGS } from "@/config/brand";
import { CATEGORIES } from "@/data/seed-products";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale, SiteSettings } from "@/types";

export function Header({
  locale,
  dict,
  settings = DEFAULT_SITE_SETTINGS,
  productCount = 52,
}: {
  locale: Locale;
  dict: Dictionary;
  settings?: SiteSettings;
  productCount?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const otherLocale: Locale = locale === "vi" ? "en" : "vi";
  const switchedPath = pathname.replace(/^\/(vi|en)/, `/${otherLocale}`) || `/${otherLocale}`;

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(
      q ? `/${locale}/products?q=${encodeURIComponent(q)}` : `/${locale}/products`
    );
  }

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* 1. Top Brand-Blue Utility Bar (Synced with Sapphire token) */}
      <div className="bg-[var(--header-utility-bg)] text-white text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="font-medium tracking-wide truncate">
            <span className="sm:hidden font-bold tracking-wide text-xs">
              {locale === "en" ? "NP COOLING" : "NHẬT PHÁT"}
            </span>
            <span className="hidden sm:inline">
              {locale === "en" ? BRAND.sloganEn : BRAND.sloganVi}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${settings.email}`}
              className="hidden sm:inline font-medium hover:underline"
            >
              {settings.email}
            </a>
            <span className="hidden sm:inline text-white/50">|</span>
            <a
              href={`tel:${settings.hotlineRaw}`}
              className="font-semibold hover:underline spec-mono"
            >
              Hotline: {settings.hotlineDisplay}
            </a>
            <span className="text-white/40">|</span>
            <Link
              href={switchedPath}
              className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 px-2 py-0.5 rounded text-xs font-bold transition"
              title="Switch language"
            >
              <Globe className="w-3 h-3" />
              {locale === "vi" ? "EN" : "VI"}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Clean White Navigation Bar */}
      <div className="bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 h-[68px] xl:h-[72px] flex items-center justify-between gap-2 xl:gap-3">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center shrink-0">
            <img
              src={BRAND.logoPath}
              alt="Nhật Phát Refrigeration Logo"
              className="h-7 lg:h-9 xl:h-11 w-auto object-contain"
            />
          </Link>

          {/* Center Navigation Links — Always horizontal on tablet/laptop/desktop (md+) */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 xl:gap-1.5">
            <Link
              href={`/${locale}`}
              className={`px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold transition whitespace-nowrap ${
                isActive(`/${locale}`)
                  ? "bg-brand-50 text-brand-700"
                  : "text-steel-800 hover:bg-steel-50 hover:text-brand-600"
              }`}
            >
              {dict.nav.home}
            </Link>

            <Link
              href={`/${locale}/oem-factory`}
              className={`px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold transition whitespace-nowrap ${
                isActive(`/${locale}/oem-factory`)
                  ? "bg-brand-50 text-brand-700"
                  : "text-steel-800 hover:bg-steel-50 hover:text-brand-600"
              }`}
            >
              {dict.nav.about}
            </Link>

            {/* Sản phẩm dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                href={`/${locale}/products`}
                onClick={() => setProductsMenuOpen(false)}
                className={`inline-flex items-center gap-0.5 px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold transition whitespace-nowrap ${
                  isActive(`/${locale}/products`)
                    ? "bg-brand-50 text-brand-700"
                    : "text-steel-800 hover:bg-steel-50 hover:text-brand-600"
                }`}
              >
                <span>{dict.nav.products}</span>
                <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
              </Link>

              {productsMenuOpen && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-steel-200 py-2 overflow-hidden">
                    <Link
                      href={`/${locale}/products`}
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm font-bold text-brand-600 hover:bg-brand-50 border-b border-steel-100"
                    >
                      {locale === "en" ? `All Products (${productCount} Models)` : `Tất cả sản phẩm (${productCount} Model)`}
                    </Link>
                    {CATEGORIES.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/${locale}/products?category=${c.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm font-semibold text-steel-700 hover:bg-steel-50 hover:text-brand-600 transition"
                      >
                        {locale === "en" ? c.name_en : c.name_vi}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href={`/${locale}#du-an`}
              className="px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold text-steel-800 hover:bg-steel-50 hover:text-brand-600 transition whitespace-nowrap"
            >
              {dict.nav.projects}
            </Link>

            <Link
              href={`/${locale}/news`}
              className={`px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold transition whitespace-nowrap ${
                isActive(`/${locale}/news`)
                  ? "bg-brand-50 text-brand-700"
                  : "text-steel-800 hover:bg-steel-50 hover:text-brand-600"
              }`}
            >
              {dict.nav.news}
            </Link>

            <Link
              href={`/${locale}/contact`}
              className={`px-2 lg:px-3 py-2 rounded-lg text-[12.5px] lg:text-[13.5px] xl:text-[14px] font-bold transition whitespace-nowrap ${
                isActive(`/${locale}/contact`)
                  ? "bg-brand-50 text-brand-700"
                  : "text-steel-800 hover:bg-steel-50 hover:text-brand-600"
              }`}
            >
              {dict.nav.contact}
            </Link>
          </nav>

          {/* Right 2 Action Buttons: Tìm kiếm | Hotline */}
          <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[38px] border border-steel-200 hover:border-brand-400 bg-white text-steel-800 hover:text-brand-600 px-3 xl:px-4 py-1.5 rounded-lg text-xs xl:text-[13px] font-bold transition whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-steel-500" />
              <span>{dict.nav.search}</span>
            </button>

            <a
              href={`tel:${settings.hotlineRaw}`}
              className="hidden md:inline-flex items-center justify-center gap-1.5 min-h-[38px] bg-brand-500 hover:bg-brand-600 text-white px-3 lg:px-4 xl:px-4 py-1.5 rounded-lg text-xs xl:text-[13px] font-bold transition shadow-sm whitespace-nowrap spec-mono"
            >
              <PhoneCall className="w-3.5 h-3.5 text-sky-200" />
              <span>
                {dict.nav.hotlineLabel} {settings.hotlineDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-steel-200 text-steel-700"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Quick Search Expandable Bar */}
        {searchOpen && (
          <div className="border-t border-steel-200 bg-steel-50">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.catalog.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-steel-300 bg-white text-sm focus:border-brand-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition"
              >
                {dict.nav.search}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-steel-500 hover:text-steel-800"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Menu (only on phones < 768px) */}
        {mobileOpen && (
          <div className="md:hidden border-t border-steel-200 bg-white px-4 py-3 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {[
                { href: `/${locale}`, label: dict.nav.home },
                { href: `/${locale}/oem-factory`, label: dict.nav.about },
                { href: `/${locale}/products`, label: dict.nav.products },
                { href: `/${locale}#du-an`, label: dict.nav.projects },
                { href: `/${locale}/news`, label: dict.nav.news },
                { href: `/${locale}/contact`, label: dict.nav.contact },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold text-steel-800 bg-steel-50 hover:bg-brand-50 hover:text-brand-600"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <form onSubmit={handleSearchSubmit} className="pt-2 flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.nav.search + "..."}
                className="flex-1 min-h-[44px] rounded-lg border border-steel-300 px-3 py-2 text-sm outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] bg-steel-900 text-white px-4 py-2 rounded-lg text-xs font-bold"
              >
                {dict.nav.search}
              </button>
            </form>

            <div className="pt-2 border-t border-steel-100 flex items-center gap-2">
              <a
                href={`tel:${settings.hotlineRaw}`}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center text-center bg-brand-500 text-white px-2 py-2.5 rounded-lg text-xs sm:text-sm font-bold spec-mono whitespace-nowrap"
              >
                Hotline {settings.hotlineDisplay}
              </a>
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center text-center border border-brand-500 text-brand-600 py-2.5 rounded-lg text-sm font-bold"
              >
                Chat Zalo
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
