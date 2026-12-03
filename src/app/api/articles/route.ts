import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { listArticles, upsertArticle } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { Article } from "@/types";

export async function GET() {
  const articles = await listArticles();
  return NextResponse.json({ articles });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as Partial<Article>;
  if (!body.title_vi) {
    return NextResponse.json({ error: "Thiếu tiêu đề bài viết" }, { status: 400 });
  }
  const id = body.id || `art-${Date.now()}`;
  const article: Article = {
    id,
    slug: body.slug || slugify(body.title_vi),
    category_vi: body.category_vi || "Kiến thức điện lạnh",
    category_en: body.category_en || "Technical Insights",
    title_vi: body.title_vi.trim(),
    title_en: (body.title_en || body.title_vi).trim(),
    excerpt_vi: body.excerpt_vi || "",
    excerpt_en: body.excerpt_en || body.excerpt_vi || "",
    content_vi: body.content_vi || "",
    content_en: body.content_en || body.content_vi || "",
    coverImage: body.coverImage || "/images/products/ncr-2s-1500-inox.jpg",
    publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
    readTimeMinutes: Number(body.readTimeMinutes || 4),
    featured: Boolean(body.featured),
  };
  const saved = await upsertArticle(article);
  return NextResponse.json({ article: saved });
}
