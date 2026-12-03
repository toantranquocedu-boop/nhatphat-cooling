import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BRAND } from "@/config/brand";
import { getDictionary } from "@/i18n/dictionaries";
import { getArticleBySlug, listProducts } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import type { Locale } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: locale === "en" ? article.title_en : article.title_vi,
    description: locale === "en" ? article.excerpt_en : article.excerpt_vi,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);

  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const products = (await listProducts()).filter((p) => p.featured).slice(0, 3);
  const title = locale === "en" ? article.title_en : article.title_vi;
  const content = locale === "en" ? article.content_en : article.content_vi;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    datePublished: article.publishedAt,
    publisher: { "@type": "Organization", name: BRAND.companyNameVi },
    image: `${BRAND.siteUrl}${article.coverImage}`,
  };

  const blocks = content.split("\n\n").filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/${locale}/news`}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        {dict.newsPage.backToNews}
      </Link>

      <article className="bg-white rounded-2xl border border-steel-200 overflow-hidden shadow-sm">
        <div className="h-64 sm:h-80 bg-white border-b border-steel-100 p-4 flex items-center justify-center">
          <img src={article.coverImage} alt={title} className="max-h-full w-full object-contain" />
        </div>
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-steel-500">
            <span className="font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              {locale === "en" ? article.category_en : article.category_vi}
            </span>
            <span className="inline-flex items-center gap-1 spec-mono">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1 spec-mono">
              <Clock className="w-3.5 h-3.5" />
              {article.readTimeMinutes} {dict.newsPage.minRead}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-steel-950 leading-tight">
            {title}
          </h1>

          <div className="space-y-4 text-steel-700 leading-relaxed text-[15px]">
            {blocks.map((block, idx) => {
              if (block.startsWith("### ")) {
                return (
                  <h2 key={idx} className="text-lg font-extrabold text-steel-900 pt-3">
                    {block.replace(/^###\s+/, "")}
                  </h2>
                );
              }
              if (block.includes("\n- ") || block.startsWith("- ")) {
                const lines = block.split("\n").map((l) => l.replace(/^-\s+/, ""));
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-2">
                    {lines.map((l, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: l.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                    ))}
                  </ul>
                );
              }
              return (
                <p
                  key={idx}
                  dangerouslySetInnerHTML={{
                    __html: block.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                  }}
                />
              );
            })}
          </div>
        </div>
      </article>

      <section>
        <h2 className="text-xl font-extrabold text-steel-900 mb-5">
          {dict.newsPage.relatedProductsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} dict={dict} />
          ))}
        </div>
      </section>
    </div>
  );
}
