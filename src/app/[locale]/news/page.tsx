import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { listArticles } from "@/lib/store";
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
        title: "Refrigeration Knowledge & Industry Guides",
        description:
          "Commercial kitchen cold-storage sizing, R290 efficiency insights, and condenser maintenance guides from Nhat Phat Refrigeration.",
      }
    : {
        title: "Kiến Thức Điện Lạnh Công Nghiệp & Tin Tức F&B",
        description:
          "Cẩm nang chọn tủ đông inox, bàn mát, hướng dẫn bảo trì dàn nóng và giải pháp OEM từ nhà máy Nhật Phát.",
      };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);
  const articles = await listArticles();

  return (
    <div>
      <section className="relative bg-frost-sapphire text-white py-14 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-200">
            TECHNICAL KNOWLEDGE BASE
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">{dict.newsPage.title}</h1>
          <p className="text-sky-50/90 mt-2 max-w-2xl text-sm sm:text-base">
            {dict.newsPage.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={`/${locale}/news/${art.slug}`}
              className="group bg-white rounded-xl border border-steel-200 hover:border-brand-500 hover:shadow-lg transition overflow-hidden flex flex-col"
            >
              <div className="h-52 bg-white border-b border-steel-100 p-3 flex items-center justify-center overflow-hidden">
                <img
                  src={art.coverImage}
                  alt={locale === "en" ? art.title_en : art.title_vi}
                  className="max-h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-steel-500 mb-2">
                  <span className="font-bold text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-full">
                    {locale === "en" ? art.category_en : art.category_vi}
                  </span>
                  <span className="inline-flex items-center gap-1 spec-mono">
                    <Clock className="w-3.5 h-3.5" />
                    {art.readTimeMinutes} {dict.newsPage.minRead}
                  </span>
                </div>
                <h2 className="font-bold text-steel-900 group-hover:text-brand-600 transition text-lg leading-snug">
                  {locale === "en" ? art.title_en : art.title_vi}
                </h2>
                <p className="text-sm text-steel-600 mt-2 line-clamp-3 flex-1 leading-relaxed">
                  {locale === "en" ? art.excerpt_en : art.excerpt_vi}
                </p>
                <div className="mt-4 pt-3 border-t border-steel-100 flex items-center justify-between text-xs">
                  <span className="spec-mono text-steel-400">{art.publishedAt}</span>
                  <span className="font-bold text-brand-600 inline-flex items-center gap-1">
                    {dict.newsPage.readMore}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
