import React from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings, listProducts } from "@/lib/store";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import type { Locale } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Commercial Refrigeration Catalog (50+ Models)",
        description:
          "Filter upright stainless freezers, chillers, refrigerated prep tables, Low-E glass bar chillers, saladettes, draft beer coolers, and custom OEM units by capacity and dimensions.",
      }
    : {
        title: "Danh Mục Thiết Bị Lạnh Công Nghiệp (50+ Model)",
        description:
          "Tra cứu thông số kỹ thuật tủ đông inox, tủ mát inox, bàn lạnh, bàn salad, tủ bảo quản bia và tủ lạnh customize của Điện Lạnh Nhật Phát.",
      };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { category, q } = await searchParams;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);
  const [products, settings] = await Promise.all([listProducts(), getSiteSettings()]);

  return (
    <div>
      {/* Luminous Sapphire Frost Header Banner */}
      <section className="bg-frost-sapphire text-white py-12 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-200">
            NHAT PHAT COOLING CATALOG
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">{dict.catalog.title}</h1>
          <p className="text-sky-50/90 mt-2 max-w-2xl text-sm sm:text-base">
            {dict.catalog.subtitle}
          </p>
        </div>
      </section>

      <ProductCatalogClient
        key={`${category || "all"}-${q || ""}`}
        products={products}
        locale={locale}
        dict={dict}
        initialCategory={category}
        initialQuery={q}
        zaloUrl={settings.zaloUrl}
      />
    </div>
  );
}
