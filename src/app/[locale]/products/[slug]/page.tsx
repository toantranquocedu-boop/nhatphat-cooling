import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ChevronRight, ShieldCheck, Snowflake } from "lucide-react";
import { BRAND } from "@/config/brand";
import { CATEGORIES } from "@/data/seed-products";
import { getDictionary } from "@/i18n/dictionaries";
import { getProductBySlug, getSiteSettings, listProducts } from "@/lib/store";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";
import type { Locale } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  const name = locale === "en" ? product.name_en : product.name_vi;
  const desc = locale === "en" ? product.summary_en : product.summary_vi;
  const capText =
    locale === "en"
      ? product.capacityDisplay_en || `${product.capacityLiters}L`
      : product.capacityDisplay_vi || `${product.capacityLiters}L`;
  return {
    title: `${name} (${product.model})`,
    description: `${desc} | ${product.dimensions} | ${capText} | ${product.tempRange}`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);

  const [product, allProducts, settings] = await Promise.all([
    getProductBySlug(slug),
    listProducts(),
    getSiteSettings(),
  ]);
  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const catMeta = CATEGORIES.find((c) => c.slug === product.category);
  const name = locale === "en" ? product.name_en : product.name_vi;
  const summary = locale === "en" ? product.summary_en : product.summary_vi;

  const specRows = [
    { label: dict.productDetail.specLabels.model, value: product.model, mono: true },
    { label: dict.productDetail.specLabels.dimensions, value: product.dimensions, mono: true },
    {
      label: dict.productDetail.specLabels.capacity,
      value:
        locale === "en"
          ? product.capacityDisplay_en || `${product.capacityLiters} L`
          : product.capacityDisplay_vi || `${product.capacityLiters} L`,
      mono: !product.capacityDisplay_vi && !product.capacityDisplay_en,
    },
    { label: dict.productDetail.specLabels.weight, value: product.weightKg, mono: true },
    { label: dict.productDetail.specLabels.tempRange, value: product.tempRange, mono: true },
    { label: dict.productDetail.specLabels.totalPower, value: product.totalPower, mono: true },
    { label: dict.productDetail.specLabels.compressor, value: product.compressor, mono: false },
    { label: dict.productDetail.specLabels.refrigerant, value: product.refrigerantVoltage, mono: true },
    {
      label: dict.productDetail.specLabels.material,
      value: locale === "en" ? product.materialAndCoil_en : product.materialAndCoil_vi,
      mono: false,
    },
    {
      label: dict.productDetail.specLabels.coolingType,
      value: dict.catalog.coolingTypes[product.coolingType],
      mono: false,
    },
    {
      label: dict.productDetail.specLabels.doorConfig,
      value:
        locale === "en"
          ? product.doorConfigDisplay_en || `${product.doorCount} ${dict.productDetail.doorsSuffix} · ${dict.catalog.doorTypes[product.doorType]}`
          : product.doorConfigDisplay_vi || `${product.doorCount} ${dict.productDetail.doorsSuffix} · ${dict.catalog.doorTypes[product.doorType]}`,
      mono: false,
    },
    {
      label: dict.productDetail.specLabels.coolDown,
      value: locale === "en" ? product.coolDownTime_en : product.coolDownTime_vi,
      mono: false,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    sku: product.model,
    description: summary,
    brand: { "@type": "Brand", name: BRAND.shortName },
    image: `${BRAND.siteUrl}${product.image}`,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-steel-500">
        <Link href={`/${locale}`} className="hover:text-brand-600">
          {dict.nav.home}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/${locale}/products`} className="hover:text-brand-600">
          {dict.productDetail.breadcrumbProducts}
        </Link>
        {catMeta && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={`/${locale}/products?category=${catMeta.slug}`}
              className="hover:text-brand-600"
            >
              {locale === "en" ? catMeta.name_en : catMeta.name_vi}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-steel-800 spec-mono">{product.model}</span>
      </nav>

      {/* Top Section: Gallery + Overview + Spec Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Product Visual */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-steel-200 p-8 aspect-square flex items-center justify-center relative shadow-sm">
            <span className="absolute top-4 left-4 spec-mono text-xs font-bold bg-steel-950 text-white px-3 py-1 rounded">
              {product.model}
            </span>
            <span className="absolute top-4 right-4 spec-mono text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200 px-3 py-1 rounded inline-flex items-center gap-1">
              <Snowflake className="w-3.5 h-3.5" />
              {product.tempRange}
            </span>
            <img
              src={product.image}
              alt={name}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="bg-steel-950 text-white rounded-xl p-4 flex items-center gap-3 text-xs">
            <ShieldCheck className="w-6 h-6 text-ice-400 shrink-0" />
            <div>
              <p className="font-bold">{dict.footer.warrantyBadge}</p>
              <p className="text-steel-400 mt-0.5">
                {locale === "en" ? settings.factoryAddressEn : settings.factoryAddressVi}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Title, Summary & Full Spec Sheet */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            {catMeta && (
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-600">
                {locale === "en" ? catMeta.name_en : catMeta.name_vi}
              </span>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-steel-950 mt-1 leading-tight">
              {name}
            </h1>
            <p className="text-steel-600 mt-3 text-sm sm:text-base leading-relaxed">{summary}</p>
          </div>

          {/* Engineering Specification Table */}
          <div className="bg-white rounded-xl border border-steel-200 overflow-hidden shadow-sm">
            <div className="bg-steel-900 text-white px-5 py-3 flex items-center justify-between">
              <h2 className="font-bold text-sm uppercase tracking-wider">
                {dict.productDetail.specsTitle}
              </h2>
              <span className="spec-mono text-xs text-ice-400">{product.model}</span>
            </div>
            <div className="divide-y divide-steel-100">
              {specRows.map((row, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-12 px-5 py-2.5 text-sm ${
                    idx % 2 === 0 ? "bg-white" : "bg-steel-50/60"
                  }`}
                >
                  <span className="col-span-5 text-steel-500 font-medium">{row.label}</span>
                  <span
                    className={`col-span-7 text-steel-900 font-semibold ${
                      row.mono ? "spec-mono" : ""
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Quote CTA + Technical Tabs */}
          <ProductDetailClient product={product} locale={locale} dict={dict} settings={settings} />
        </div>
      </div>

      {/* Key Advantages Section (Displayed on ALL Products) */}
      <section className="bg-white rounded-2xl border border-steel-200 shadow-sm overflow-hidden">
        <div className="bg-frost-sapphire text-white px-6 py-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-sky-200">
                NHAT PHAT QUALITY STANDARD
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                {dict.productDetail.advantagesTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-sky-100 max-w-md">
              {dict.productDetail.advantagesSubtitle}
            </p>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dict.productDetail.advantagesItems.map((adv, idx) => (
              <div
                key={idx}
                className="bg-steel-50 rounded-xl border border-steel-200 p-4 space-y-2"
              >
                <h3 className="font-bold text-brand-700 text-sm">{adv.title}</h3>
                <ul className="space-y-1.5">
                  {adv.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2 text-xs text-steel-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="sm:col-span-2 bg-brand-50 border border-brand-200 rounded-xl px-4 py-3 text-xs font-semibold text-brand-800 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0" />
              <span>{dict.productDetail.advantagesNote}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <a
              href="/images/factory/foam-quality-advantages.jpg"
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl overflow-hidden border border-steel-200 shadow-sm hover:shadow-md transition"
              title={dict.productDetail.advantagesTitle}
            >
              <img
                src="/images/factory/foam-quality-advantages.jpg"
                alt={dict.productDetail.advantagesTitle}
                className="w-full h-auto object-cover"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-steel-200">
          <h2 className="text-xl sm:text-2xl font-extrabold text-steel-900 mb-6">
            {dict.productDetail.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
