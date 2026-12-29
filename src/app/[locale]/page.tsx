import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Truck,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import { IS_TET_THEME } from "@/config/theme";
import {
  TetBlossomBranch,
  TetCardBlossom,
  TetHeroSnowflakes,
  TetLanterns,
} from "@/components/TetDecor";
import { CATEGORIES } from "@/data/seed-products";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings, listArticles, listProducts, listProjects } from "@/lib/store";
import type { CategorySlug, Locale, Product } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn
      ? "Nhat Phat Refrigeration — Commercial Cold Equipment & OEM Factory"
      : "Nhật Phát — Thiết Bị Lạnh Công Nghiệp & Gia Công OEM",
    description: isEn
      ? "Direct factory manufacturer of commercial stainless steel chillers, freezers, beer dispensers, saladettes and custom OEM refrigeration in Hanoi, Vietnam. 24-month unit & 36-month compressor warranty."
      : "Nhà máy sản xuất trực tiếp bàn lạnh inox, tủ đông công nghiệp, tủ bia, tủ salad và gia công OEM/Customize tại Hà Nội. Bảo hành thiết bị 24 tháng, máy nén 36 tháng.",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: "/vi",
        en: "/en",
      },
    },
  };
}

const CATEGORY_LIFESTYLE_IMG: Record<CategorySlug, string> = {
  "counter-inox": "/images/lifestyle/counter-inox.jpg",
  "beer-cabinet": "/images/lifestyle/beer-cabinet.jpg",
  "counter-glass": "/images/lifestyle/counter-glass.jpg",
  saladette: "/images/lifestyle/saladette.jpg",
  "upright-inox": "/images/lifestyle/upright-inox.jpg",
  customize: "/images/lifestyle/customize-oem.jpg",
};

const CATEGORY_SHOWCASE_MODELS: Record<CategorySlug, string[]> = {
  "counter-inox": ["NCR-1S096", "NCR-2S126", "NCR-2S157", "NCF-3S187"],
  "beer-cabinet": ["NPB-FC60-1", "NPB-FC60F-2", "NPB-DW4B-B", "NPB-DW4B-T"],
  "counter-glass": ["NCR-1G096", "NCR-2G126", "NCR-3G186", "NL900F.3M.S"],
  saladette: ["NSR-1S097", "NSR-2S127", "NSR-2S157", "NSR-3S187"],
  "upright-inox": ["NUR-2S078", "NUF-4S128", "NUFR-4S128", "NUF-6S188"],
  customize: ["OEM-WINE835", "OEM-GEL72", "OEM-MED165", "OEM-SL800"],
};

function pickFourForCategory(allProducts: Product[], slug: CategorySlug): Product[] {
  const inCat = allProducts.filter((p) => p.category === slug);
  const preferred = CATEGORY_SHOWCASE_MODELS[slug] || [];
  const chosen: Product[] = [];
  for (const m of preferred) {
    const found = inCat.find((p) => p.model === m);
    if (found) chosen.push(found);
  }
  for (const p of inCat) {
    if (chosen.length >= 4) break;
    if (!chosen.some((c) => c.id === p.id)) chosen.push(p);
  }
  return chosen.slice(0, 4);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);

  const [allProducts, allArticles, projects, settings] = await Promise.all([
    listProducts(),
    listArticles(),
    listProjects(),
    getSiteSettings(),
  ]);
  const featuredArticles = allArticles.slice(0, 3);
  const heroBgImage =
    settings.heroBannerImage && !settings.heroBannerImage.includes("hero-industrial")
      ? settings.heroBannerImage
      : "/images/hero/hero-cover.jpg";
  const heroTitleLine1 =
    (locale === "en" ? settings.heroTitleEn : settings.heroTitleVi)?.trim() ||
    dict.hero.titleLine1;
  const heroTitleHighlight =
    (locale === "en" ? settings.heroTitleHighlightEn : settings.heroTitleHighlightVi)?.trim() ||
    dict.hero.titleHighlight;
  const heroSubtitle =
    (locale === "en" ? settings.heroSubtitleEn : settings.heroSubtitleVi)?.trim() ||
    dict.hero.subtitle;

  return (
    <div>
      {/* 1. HERO — LUXURY ARCHITECTURAL COVER + SAPPHIRE FROST SHOWCASE */}
      <section className="relative bg-[#062135] text-white overflow-hidden">
        {heroBgImage ? (
          <>
            <img
              src={heroBgImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: IS_TET_THEME
                  ? "linear-gradient(100deg, rgba(69,10,10,0.88) 0%, rgba(1,55,88,0.72) 52%, rgba(88,28,28,0.50) 100%)"
                  : "linear-gradient(100deg, rgba(4,24,39,0.92) 0%, rgba(1,65,102,0.72) 52%, rgba(6,33,53,0.52) 100%)",
              }}
            />
          </>
        ) : null}
        <div className="absolute inset-0 bg-snowflake-mesh opacity-60 pointer-events-none" />
        {IS_TET_THEME && (
          <>
            <TetHeroSnowflakes />
            <TetLanterns />
            <TetBlossomBranch
              variant="dao"
              className="hidden md:block pointer-events-none absolute bottom-1 left-0 w-44 h-16 opacity-80 z-[3]"
            />
            <TetBlossomBranch
              variant="mai"
              className="hidden md:block pointer-events-none absolute bottom-1 right-0 w-44 h-16 opacity-80 z-[3] -scale-x-100"
            />
          </>
        )}
        {/* Crisp decorative snowflake accents */}
        <Snowflake className="hidden md:block absolute -top-10 -left-10 w-64 h-64 text-sky-200/10 pointer-events-none" strokeWidth={1} />
        <Snowflake className="hidden lg:block absolute bottom-6 right-[38%] w-40 h-40 text-sky-100/10 pointer-events-none" strokeWidth={1} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm ${
                  IS_TET_THEME
                    ? "bg-red-900/45 border-amber-300/50 text-amber-100"
                    : "bg-white/15 border-sky-200/30 text-sky-100"
                }`}
              >
                <Snowflake
                  className={`w-3.5 h-3.5 ${IS_TET_THEME ? "text-amber-300" : "text-sky-200"}`}
                />
                {IS_TET_THEME
                  ? locale === "en"
                    ? "Tet 2027 • Direct Factory Manufacturer"
                    : "Xuân 2027 • Nhà Máy Sản Xuất & Gia Công OEM"
                  : dict.hero.badge}
              </div>

              <h1 className="font-extrabold tracking-[-0.02em] leading-[1.2] heading-balance">
                <span className="block text-2xl sm:text-3xl lg:text-[32px] xl:text-[38px] text-white">
                  {heroTitleLine1}
                </span>
                <span className="block text-[21px] sm:text-[26px] lg:text-[26px] xl:text-[32px] text-sky-200 mt-1 sm:whitespace-nowrap">
                  {heroTitleHighlight}
                </span>
              </h1>

              <p className="text-sm sm:text-[15px] text-sky-50/95 leading-relaxed max-w-xl">
                {heroSubtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/${locale}/products`}
                  className={`inline-flex items-center gap-2 min-h-[44px] font-extrabold text-sm px-5 py-3 rounded-lg transition shadow-lg shadow-brand-950/25 ${
                    IS_TET_THEME
                      ? "bg-amber-300 text-red-950 hover:bg-amber-200"
                      : "bg-white text-brand-700 hover:bg-sky-50"
                  }`}
                >
                  {dict.hero.ctaCatalog}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/${locale}/oem-factory`}
                  className="inline-flex items-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm px-5 py-3 rounded-lg transition backdrop-blur-sm"
                >
                  {dict.hero.ctaOem}
                </Link>
              </div>
            </div>

            {/* Right Flagship Best-Seller Product Showcase */}
            <div className="lg:col-span-5">
              <Link
                href={`/${locale}/products/tu-ban-mat-2-canh-inox-1200x600-ncr-2s126`}
                className={`group block rounded-2xl bg-white/10 border ring-1 ring-inset p-4 sm:p-5 backdrop-blur-md shadow-2xl hover:bg-white/15 transition-all ${
                  IS_TET_THEME
                    ? "border-amber-300/45 ring-amber-200/20 hover:border-amber-200/80"
                    : "border-white/20 ring-white/10 hover:border-sky-200/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-900 bg-sky-200 px-2.5 py-1 rounded-md shadow-sm">
                    <Snowflake className="w-3 h-3" />
                    {locale === "en" ? "Best Seller #1" : "Sản phẩm bán chạy #1"}
                  </span>
                  <span className="spec-mono text-xs font-bold text-sky-100">NCR-2S126</span>
                </div>

                <div className="relative bg-white rounded-xl p-5 flex items-center justify-center h-56 sm:h-60 overflow-hidden shadow-inner">
                  <img
                    src="/images/products/ncr-2s-1200-inox.jpg"
                    alt={
                      locale === "en"
                        ? "Nhat Phat 2-Door Stainless Counter Chiller NCR-2S126"
                        : "Tủ bàn mát 2 cánh inox Nhật Phát NCR-2S126"
                    }
                    className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-bold text-white text-sm sm:text-base group-hover:text-sky-200 transition">
                      {locale === "en"
                        ? "2-Door Stainless Counter Chiller 1200x600x850"
                        : "Tủ bàn mát 2 cánh inox 1200x600x850"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] spec-mono">
                      <span className="bg-[#062135]/60 border border-white/15 text-sky-100 px-2 py-0.5 rounded">0°C ~ 10°C</span>
                      <span className="bg-[#062135]/60 border border-white/15 text-sky-50 px-2 py-0.5 rounded">1200x600x850mm</span>
                      <span className="bg-[#062135]/60 border border-white/15 text-sky-50 px-2 py-0.5 rounded">260L</span>
                      <span className="bg-[#062135]/60 border border-white/15 text-sky-50 px-2 py-0.5 rounded">368W · R290</span>
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-white text-brand-700 group-hover:bg-sky-200 flex items-center justify-center shrink-0 transition shadow">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* 4 Unified Frosted Glass Trust Metrics Bar */}
          <div className="mt-10 bg-[#062135]/45 border border-white/15 backdrop-blur-md rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15 overflow-hidden">
            {[
              { icon: ShieldCheck, val: dict.hero.stat1Val, label: dict.hero.stat1Label },
              { icon: Award, val: dict.hero.stat2Val, label: dict.hero.stat2Label },
              { icon: Clock, val: dict.hero.stat3Val, label: dict.hero.stat3Label },
              { icon: Truck, val: dict.hero.stat4Val, label: dict.hero.stat4Label },
            ].map((s, idx) => (
              <div key={idx} className="p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-sky-200/20 flex items-center justify-center shrink-0 text-sky-200">
                  <s.icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-base font-extrabold text-white spec-mono">{s.val}</p>
                  <p className="text-xs text-sky-100/90 leading-tight">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CATEGORY-BY-CATEGORY PRODUCT SHOWCASE (CLEAN 1 LIFESTYLE + 4 CARDS PER ROW) */}
      <section className="py-12 lg:py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Quick-Jump Category Pills — Balanced 2-tier row */}
          <div className="space-y-4 pb-5 border-b border-steel-200/80">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-500">
                {dict.home.categoriesKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900 mt-1 heading-balance">
                {dict.home.categoriesTitle}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORIES.map((cat, idx) => (
                <a
                  key={cat.slug}
                  href={`#cat-${cat.slug}`}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] text-xs font-bold px-4 py-2 rounded-full border transition ${
                    idx === 0
                      ? "bg-brand-500 text-white border-brand-500 shadow-sm hover:bg-brand-600"
                      : "bg-surface-canvas text-steel-700 border-steel-200 hover:border-brand-500 hover:bg-surface-subtle hover:text-brand-700"
                  }`}
                >
                  {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />}
                  {locale === "en" ? cat.name_en : cat.name_vi}
                </a>
              ))}
            </div>
          </div>

          {/* Stacked Clean Showcase Rows */}
          <div className="space-y-14">
            {CATEGORIES.map((cat, idx) => {
              const rowProducts = pickFourForCategory(allProducts, cat.slug);
              const catName = locale === "en" ? cat.name_en : cat.name_vi;
              const isBestSeller = idx === 0;
              return (
                <div key={cat.slug} id={`cat-${cat.slug}`} className="scroll-mt-28">
                  {/* Signature Slanted Ribbon Category Header Bar */}
                  <div className="flex items-stretch justify-between bg-[var(--surface-subtle)] border-b-2 border-brand-500 mb-5 overflow-hidden rounded-tl-md">
                    <div className="flex items-stretch">
                      <div
                        className="relative bg-gradient-to-r from-brand-600 to-brand-500 text-white pl-4 sm:pl-5 pr-8 sm:pr-10 py-2.5 flex items-center gap-2.5"
                        style={{
                          clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 100%, 0 100%)",
                        }}
                      >
                        <h3 className="text-xs sm:text-sm md:text-[15px] font-extrabold uppercase tracking-wide whitespace-nowrap">
                          {catName}
                        </h3>
                        {isBestSeller && (
                          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-extrabold uppercase bg-sky-200 text-brand-900 px-2 py-0.5 rounded-full">
                            {locale === "en" ? "Best Seller" : "Bán chạy #1"}
                          </span>
                        )}
                      </div>
                      {/* Parallel Diagonal Accent Slash */}
                      <div
                        className="hidden sm:block w-3 bg-brand-400/80 -ml-2"
                        style={{
                          clipPath: "polygon(0 0, 45% 0, 100% 100%, 55% 100%)",
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      {IS_TET_THEME && (
                        <TetBlossomBranch
                          variant={idx % 2 === 0 ? "dao" : "mai"}
                          className="hidden md:block w-24 h-8 opacity-85 pointer-events-none shrink-0"
                        />
                      )}
                      <Link
                        href={`/${locale}/products?category=${cat.slug}`}
                        className="inline-flex items-center gap-1 px-3 sm:px-4 text-xs sm:text-[13px] font-semibold italic text-brand-600 hover:text-brand-400 transition whitespace-nowrap"
                      >
                        <span className="hidden sm:inline">
                          {locale === "en" ? `View all ${catName}` : `Xem tất cả ${catName}`}
                        </span>
                        <span className="sm:hidden">
                          {locale === "en" ? "View all" : "Xem tất cả"}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* 5-Column Row: 1 Tall Lifestyle Photo Left + 4 Crisp Product Cards Right */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                    {/* Left Feature Authentic Lifestyle Photo */}
                    <Link
                      href={`/${locale}/products?category=${cat.slug}`}
                      className="group relative lg:col-span-3 rounded-xl overflow-hidden border border-steel-200/90 shadow-sm min-h-[280px] lg:min-h-[310px] block bg-[#062135]"
                    >
                      <img
                        src={CATEGORY_LIFESTYLE_IMG[cat.slug]}
                        alt={catName}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062135]/95 via-[#062135]/60 to-transparent pt-10 px-4 pb-3.5 text-white">
                        <p className="text-xs font-bold uppercase tracking-wider text-sky-200">
                          {cat.tempBadge}
                        </p>
                        <p className="text-xs text-white/95 line-clamp-2 mt-0.5 leading-snug">
                          {locale === "en" ? cat.shortDesc_en : cat.shortDesc_vi}
                        </p>
                      </div>
                    </Link>

                    {/* Right 4 Clean White-Top / Blue-Bottom Product Cards */}
                    <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-3.5">
                      {rowProducts.map((product, pIdx) => {
                        const prodName = locale === "en" ? product.name_en : product.name_vi;
                        return (
                          <Link
                            key={product.id}
                            href={`/${locale}/products/${product.slug}`}
                            className="group flex flex-col rounded-xl overflow-hidden border border-steel-200/90 hover:border-brand-500 bg-white shadow-[0_2px_10px_rgba(1,85,129,0.05)] hover:shadow-[0_12px_28px_rgba(1,85,129,0.14)] hover:-translate-y-1 transition-all duration-200"
                          >
                            {/* Pure White Product Stage */}
                            <div className="relative bg-white p-4 flex-1 flex items-center justify-center min-h-[175px] sm:min-h-[205px]">
                              {IS_TET_THEME && (
                                <TetCardBlossom variant={(idx + pIdx) % 2 === 0 ? "dao" : "mai"} />
                              )}
                              <img
                                src={product.image}
                                alt={prodName}
                                className="max-h-[160px] sm:max-h-[180px] w-full object-contain group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                              />
                            </div>

                            {/* Signature Brand-Blue Bottom Title & Model Plate */}
                            <div className="bg-gradient-to-b from-brand-500 to-brand-700 text-white px-3 py-3 text-center flex flex-col justify-center min-h-[96px]">
                              <h4 className="font-extrabold text-[11.5px] sm:text-[12px] uppercase leading-[1.35] line-clamp-3 tracking-tight">
                                {prodName}
                              </h4>
                              <p className="text-[11px] sm:text-xs italic text-sky-100 mt-1.5 spec-mono">
                                Model: {product.model}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Full Catalog Button */}
          <div className="pt-2 text-center">
            <Link
              href={`/${locale}/products`}
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold px-7 py-3.5 rounded-lg transition shadow-md"
            >
              {locale === "en"
                ? `Explore All ${allProducts.length} Industrial Models`
                : `Xem toàn bộ ${allProducts.length} sản phẩm`}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIAL OEM & FACTORY CAPABILITY BLOCK (LUMINOUS SAPPHIRE FROST) */}
      <section className="relative bg-frost-sapphire text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-sky-200">
              {dict.home.oemKicker}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
              {dict.home.oemTitle}
            </h2>
            <p className="text-sky-50/90 text-sm sm:text-base leading-relaxed">
              {dict.home.oemSubtitle}
            </p>
            <ul className="space-y-3">
              {dict.home.oemBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5 text-sky-200 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={`/${locale}/oem-factory`}
                className="inline-flex items-center gap-2 bg-white text-brand-700 hover:bg-sky-50 font-extrabold px-6 py-3.5 rounded-lg transition shadow-lg"
              >
                {dict.home.oemCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/20 bg-white/10 backdrop-blur-sm shadow-2xl">
              <div className="grid grid-cols-2 gap-3 p-4">
                {[
                  { src: "/images/products/ncr-2s-1500-inox.jpg", alt: "Tủ bàn mát inox Nhật Phát" },
                  { src: "/images/products/nur-4s-1100.jpg", alt: "Tủ đứng inox Nhật Phát" },
                  { src: "/images/products/nc-2g-1200-glass.jpg", alt: "Tủ bàn mát cánh kính Nhật Phát" },
                  { src: "/images/products/beer-dw-top-4b.jpg", alt: "Tủ bảo quản bia Nhật Phát" },
                ].map((item) => (
                  <div
                    key={item.src}
                    className="bg-white rounded-xl p-3 h-36 sm:h-44 flex items-center justify-center shadow-sm"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="max-h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
              <div className="bg-steel-950/90 px-6 py-4 border-t border-white/10">
                <p className="text-xs font-bold text-ice-400 uppercase tracking-wider">
                  {locale === "en" ? "DIRECT FACTORY LOCATION" : "ĐỊA CHỈ NHÀ MÁY TRỰC TIẾP"}
                </p>
                <p className="text-sm sm:text-base font-bold text-white mt-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-ice-400 shrink-0" />
                  {locale === "en" ? settings.factoryAddressEn : settings.factoryAddressVi}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEPLOYED PROJECTS */}
      <section id="du-an" className="py-16 lg:py-20 bg-surface-canvas border-b border-steel-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-500">
              {dict.home.projectsKicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900 mt-1.5 heading-balance">
              {dict.home.projectsTitle}
            </h2>
            <p className="text-steel-600 mt-2 text-sm sm:text-base">{dict.home.projectsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((prj) => (
              <div
                key={prj.id}
                className="bg-white rounded-xl border border-steel-200/90 overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-sm hover:shadow-md hover:border-brand-400 transition"
              >
                <div className="sm:col-span-5 bg-white p-3 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-steel-100">
                  <img
                    src={prj.image}
                    alt={locale === "en" ? prj.title_en : prj.title_vi}
                    className="w-full h-44 sm:h-48 object-contain"
                  />
                </div>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">
                        {locale === "en" ? prj.clientType_en : prj.clientType_vi}
                      </span>
                      <span className="text-steel-500 spec-mono">{prj.year}</span>
                    </div>
                    <h3 className="font-bold text-steel-900 mt-2 text-base leading-snug">
                      {locale === "en" ? prj.title_en : prj.title_vi}
                    </h3>
                    <p className="text-xs text-steel-600 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-500" />
                      {locale === "en" ? prj.location_en : prj.location_vi}
                    </p>
                    <p className="text-xs text-steel-600 mt-2 leading-relaxed">
                      {locale === "en" ? prj.summary_en : prj.summary_vi}
                    </p>
                  </div>
                  <ul className="space-y-1 pt-2 border-t border-steel-100 text-xs text-steel-700">
                    {(locale === "en" ? prj.equipmentList_en : prj.equipmentList_vi).map((e, i) => (
                      <li key={i} className="truncate">
                        • {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SEO NEWS & TECHNICAL KNOWLEDGE */}
      <section className="py-16 lg:py-20 bg-white border-b border-steel-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-500">
                {dict.home.newsKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900 mt-1.5 heading-balance">
                {dict.home.newsTitle}
              </h2>
              <p className="text-steel-600 mt-2 text-sm sm:text-base">{dict.home.newsSubtitle}</p>
            </div>
            <Link
              href={`/${locale}/news`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              {dict.home.viewAllNews}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((art) => (
              <Link
                key={art.id}
                href={`/${locale}/news/${art.slug}`}
                className="group bg-white rounded-xl border border-steel-200/90 hover:border-brand-400 hover:shadow-md transition overflow-hidden flex flex-col shadow-sm"
              >
                <div className="h-48 bg-white border-b border-steel-100 p-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={art.coverImage}
                    alt={locale === "en" ? art.title_en : art.title_vi}
                    className="max-h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-steel-500 mb-2">
                    <span className="font-bold text-brand-700">
                      {locale === "en" ? art.category_en : art.category_vi}
                    </span>
                    <span className="spec-mono">{art.publishedAt}</span>
                  </div>
                  <h3 className="font-bold text-steel-900 group-hover:text-brand-600 transition leading-snug line-clamp-2">
                    {locale === "en" ? art.title_en : art.title_vi}
                  </h3>
                  <p className="text-xs text-steel-600 mt-2 line-clamp-3 flex-1 leading-relaxed">
                    {locale === "en" ? art.excerpt_en : art.excerpt_vi}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                    {dict.newsPage.readMore}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DIRECT CONTACT / ZALO CTA BAND */}
      <section className="py-14 bg-surface-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-frost-sapphire text-white shadow-xl p-8 sm:p-10 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
            <div className="relative max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold heading-balance">
                {dict.home.ctaBandTitle}
              </h2>
              <p className="text-sky-100 mt-2 text-sm sm:text-base">{dict.home.ctaBandSubtitle}</p>
            </div>
            <div className="relative flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white text-brand-700 hover:bg-sky-50 font-extrabold px-6 py-3.5 rounded-lg transition shadow-md"
              >
                <span>{dict.home.ctaBandContact}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] bg-[#062135] hover:bg-steel-950 border border-white/20 text-white font-bold px-6 py-3.5 rounded-lg transition shadow-md"
              >
                <MessageCircle className="w-5 h-5 text-ice-400" />
                {dict.home.ctaBandZalo}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
