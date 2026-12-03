import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";
import { listArticles, listProducts } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles] = await Promise.all([listProducts(), listArticles()]);
  const locales = ["vi", "en"];

  const staticPaths = ["", "/products", "/oem-factory", "/news", "/contact"];
  const urls: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      urls.push({
        url: `${BRAND.siteUrl}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: p === "" ? "weekly" : "monthly",
        priority: p === "" ? 1 : 0.8,
      });
    }
    for (const prod of products) {
      urls.push({
        url: `${BRAND.siteUrl}/${locale}/products/${prod.slug}`,
        lastModified: new Date(prod.createdAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    for (const art of articles) {
      urls.push({
        url: `${BRAND.siteUrl}/${locale}/news/${art.slug}`,
        lastModified: new Date(art.publishedAt),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }
  return urls;
}
