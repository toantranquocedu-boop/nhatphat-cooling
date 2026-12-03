import React from "react";
import Link from "next/link";
import { Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { BRAND, DEFAULT_SITE_SETTINGS } from "@/config/brand";
import { CATEGORIES } from "@/data/seed-products";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale, SiteSettings } from "@/types";

export function Footer({
  locale,
  dict,
  settings = DEFAULT_SITE_SETTINGS,
}: {
  locale: Locale;
  dict: Dictionary;
  settings?: SiteSettings;
}) {
  return (
    <footer className="bg-steel-950 text-steel-300 border-t-2 border-brand-500 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="inline-block bg-white px-3.5 py-2 rounded-lg">
            <img
              src={BRAND.logoPath}
              alt="Nhật Phát Refrigeration"
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="text-xs font-bold text-white uppercase tracking-wide leading-relaxed">
            {locale === "en" ? BRAND.companyNameEn : BRAND.companyNameVi}
          </p>
          <p className="text-sm text-steel-300 leading-relaxed">{dict.footer.aboutText}</p>
          <div className="inline-flex items-center gap-2 text-xs text-ice-400 bg-white/5 border border-white/10 px-3 py-2 rounded-lg">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{dict.footer.warrantyBadge}</span>
          </div>
        </div>

        {/* Product Lines */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
            {dict.footer.productLines}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/${locale}/products?category=${c.slug}`}
                  className="hover:text-ice-400 transition"
                >
                  {locale === "en" ? c.name_en : c.name_vi}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
            {dict.footer.quickLinks}
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href={`/${locale}`} className="hover:text-ice-400 transition">
                {dict.nav.home}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/products`} className="hover:text-ice-400 transition">
                {dict.nav.products}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/oem-factory`} className="hover:text-ice-400 transition">
                {dict.nav.oemFactory}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/news`} className="hover:text-ice-400 transition">
                {dict.nav.news}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="hover:text-ice-400 transition">
                {dict.nav.contact}
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-steel-400 hover:text-white transition">
                Admin CMS
              </Link>
            </li>
          </ul>
        </div>

        {/* Factory & Contact */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
            {dict.footer.contactTitle}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-ice-400 shrink-0 mt-0.5" />
              <span>{locale === "en" ? settings.factoryAddressEn : settings.factoryAddressVi}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneCall className="w-4 h-4 text-ice-400 shrink-0" />
              <a
                href={`tel:${settings.hotlineRaw}`}
                className="text-white font-bold hover:text-ice-400 tabular-nums"
              >
                {settings.hotlineDisplay} ({settings.hotlineIntl})
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-ice-400 shrink-0" />
              <a href={`mailto:${settings.email}`} className="hover:text-ice-400">
                {settings.email}
              </a>
            </li>
            <li className="text-xs text-steel-400 pt-1">
              {locale === "en" ? "Tax Code (MST):" : "Mã số thuế:"}{" "}
              <strong className="text-white spec-mono">{BRAND.taxCode}</strong>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-steel-400">
          <span>© {new Date().getFullYear()} {dict.footer.copyright}</span>
          <span className="spec-mono text-steel-500">{BRAND.domain}</span>
        </div>
      </div>
    </footer>
  );
}
