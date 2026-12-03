import fs from "fs/promises";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_SITE_SETTINGS, normalizePhoneToRaw } from "@/config/brand";
import { SEED_PRODUCTS } from "@/data/seed-products";
import { SEED_ARTICLES, SEED_PROJECTS } from "@/data/seed-content";
import type {
  Article,
  LeadStatus,
  OemInquiry,
  Product,
  ProductAccessory,
  ProjectCase,
  SiteSettings,
} from "@/types";

interface LocalDbShape {
  products: Product[];
  articles: Article[];
  projects: ProjectCase[];
  oemInquiries: OemInquiry[];
  siteSettings: SiteSettings;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const MEDIA_BUCKET = "media";

function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export function isSupabaseEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function mergeSettings(raw?: Partial<SiteSettings> | null): SiteSettings {
  const merged: SiteSettings = {
    ...DEFAULT_SITE_SETTINGS,
    ...(raw || {}),
  };
  if (raw?.hotlineDisplay && !raw.hotlineRaw) {
    const norm = normalizePhoneToRaw(raw.hotlineDisplay);
    merged.hotlineRaw = norm.raw;
    merged.hotlineIntl = norm.intl;
  }
  return merged;
}

async function readLocalDb(): Promise<LocalDbShape> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalDbShape>;
    return {
      products: parsed.products && parsed.products.length > 0 ? parsed.products : SEED_PRODUCTS,
      articles: parsed.articles && parsed.articles.length > 0 ? parsed.articles : SEED_ARTICLES,
      projects: parsed.projects && parsed.projects.length > 0 ? parsed.projects : SEED_PROJECTS,
      oemInquiries: parsed.oemInquiries ?? [],
      siteSettings: mergeSettings(parsed.siteSettings),
    };
  } catch {
    const initial: LocalDbShape = {
      products: SEED_PRODUCTS,
      articles: SEED_ARTICLES,
      projects: SEED_PROJECTS,
      oemInquiries: [],
      siteSettings: DEFAULT_SITE_SETTINGS,
    };
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(db: LocalDbShape): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
  } catch (err) {
    console.warn("[LOCAL STORE WRITE WARNING]", err);
  }
}

// ---------- Row mappers for Supabase snake_case <-> TS camelCase ----------
function mapProductFromRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    model: String(row.model),
    category: row.category as Product["category"],
    name_vi: String(row.name_vi),
    name_en: String(row.name_en),
    summary_vi: String(row.summary_vi ?? ""),
    summary_en: String(row.summary_en ?? ""),
    image: String(row.image ?? "/images/products/upright-inox.jpg"),
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : undefined,
    featured: Boolean(row.featured),
    isActive: row.is_active === undefined ? true : Boolean(row.is_active),
    dimensions: String(row.dimensions ?? ""),
    capacityLiters: Number(row.capacity_liters ?? 0),
    weightKg: String(row.weight_kg ?? ""),
    tempRange: String(row.temp_range ?? ""),
    tempMode: row.temp_mode as Product["tempMode"],
    totalPower: String(row.total_power ?? ""),
    compressor: String(row.compressor ?? ""),
    refrigerantVoltage: String(row.refrigerant_voltage ?? "R290 | 220V/50Hz"),
    materialAndCoil_vi: String(row.material_and_coil_vi ?? ""),
    materialAndCoil_en: String(row.material_and_coil_en ?? ""),
    doorType: row.door_type as Product["doorType"],
    doorCount: Number(row.door_count ?? 2),
    coolingType: row.cooling_type as Product["coolingType"],
    coolDownTime_vi: String(row.cool_down_time_vi ?? ""),
    coolDownTime_en: String(row.cool_down_time_en ?? ""),
    designHighlights_vi: (row.design_highlights_vi as string[]) ?? [],
    designHighlights_en: (row.design_highlights_en as string[]) ?? [],
    operationFeatures_vi: (row.operation_features_vi as string[]) ?? [],
    operationFeatures_en: (row.operation_features_en as string[]) ?? [],
    capacityDisplay_vi: row.capacity_display_vi ? String(row.capacity_display_vi) : undefined,
    capacityDisplay_en: row.capacity_display_en ? String(row.capacity_display_en) : undefined,
    doorConfigDisplay_vi: row.door_config_display_vi ? String(row.door_config_display_vi) : undefined,
    doorConfigDisplay_en: row.door_config_display_en ? String(row.door_config_display_en) : undefined,
    accessories: Array.isArray(row.accessories) ? (row.accessories as ProductAccessory[]) : undefined,
    operationGuide_vi: Array.isArray(row.operation_guide_vi) ? (row.operation_guide_vi as string[]) : undefined,
    operationGuide_en: Array.isArray(row.operation_guide_en) ? (row.operation_guide_en as string[]) : undefined,
    warrantyNote_vi: Array.isArray(row.warranty_note_vi) ? (row.warranty_note_vi as string[]) : undefined,
    warrantyNote_en: Array.isArray(row.warranty_note_en) ? (row.warranty_note_en as string[]) : undefined,
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapProductToRow(p: Product) {
  return {
    id: p.id,
    slug: p.slug,
    model: p.model,
    category: p.category,
    name_vi: p.name_vi,
    name_en: p.name_en,
    summary_vi: p.summary_vi,
    summary_en: p.summary_en,
    image: p.image,
    gallery: p.gallery ?? [],
    featured: p.featured,
    is_active: p.isActive !== false,
    dimensions: p.dimensions,
    capacity_liters: p.capacityLiters,
    weight_kg: p.weightKg,
    temp_range: p.tempRange,
    temp_mode: p.tempMode,
    total_power: p.totalPower,
    compressor: p.compressor,
    refrigerant_voltage: p.refrigerantVoltage,
    material_and_coil_vi: p.materialAndCoil_vi,
    material_and_coil_en: p.materialAndCoil_en,
    door_type: p.doorType,
    door_count: p.doorCount,
    cooling_type: p.coolingType,
    cool_down_time_vi: p.coolDownTime_vi,
    cool_down_time_en: p.coolDownTime_en,
    design_highlights_vi: p.designHighlights_vi,
    design_highlights_en: p.designHighlights_en,
    operation_features_vi: p.operationFeatures_vi,
    operation_features_en: p.operationFeatures_en,
    capacity_display_vi: p.capacityDisplay_vi ?? null,
    capacity_display_en: p.capacityDisplay_en ?? null,
    door_config_display_vi: p.doorConfigDisplay_vi ?? null,
    door_config_display_en: p.doorConfigDisplay_en ?? null,
    accessories: p.accessories ?? [],
    operation_guide_vi: p.operationGuide_vi ?? [],
    operation_guide_en: p.operationGuide_en ?? [],
    warranty_note_vi: p.warrantyNote_vi ?? [],
    warranty_note_en: p.warrantyNote_en ?? [],
    created_at: p.createdAt,
  };
}

function mapProjectFromRow(row: Record<string, unknown>): ProjectCase {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title_vi: String(row.title_vi),
    title_en: String(row.title_en),
    clientType_vi: String(row.client_type_vi ?? ""),
    clientType_en: String(row.client_type_en ?? ""),
    location_vi: String(row.location_vi ?? ""),
    location_en: String(row.location_en ?? ""),
    summary_vi: String(row.summary_vi ?? ""),
    summary_en: String(row.summary_en ?? ""),
    equipmentList_vi: Array.isArray(row.equipment_list_vi) ? (row.equipment_list_vi as string[]) : [],
    equipmentList_en: Array.isArray(row.equipment_list_en) ? (row.equipment_list_en as string[]) : [],
    image: String(row.image ?? "/images/factory/hero-industrial.jpg"),
    year: String(row.year ?? "2026"),
  };
}

function mapProjectToRow(p: ProjectCase) {
  return {
    id: p.id,
    slug: p.slug,
    title_vi: p.title_vi,
    title_en: p.title_en,
    client_type_vi: p.clientType_vi,
    client_type_en: p.clientType_en,
    location_vi: p.location_vi,
    location_en: p.location_en,
    summary_vi: p.summary_vi,
    summary_en: p.summary_en,
    equipment_list_vi: p.equipmentList_vi,
    equipment_list_en: p.equipmentList_en,
    image: p.image,
    year: p.year,
  };
}

// ==================== PRODUCTS ====================
export async function listProducts(options?: { includeHidden?: boolean }): Promise<Product[]> {
  const includeHidden = Boolean(options?.includeHidden);
  let products: Product[] | null = null;

  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.from("products").select("*").order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      products = data.map(mapProductFromRow);
    }
  }

  if (!products) {
    const db = await readLocalDb();
    products = db.products;
  }

  return includeHidden ? products : products.filter((p) => p.isActive !== false);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await listProducts({ includeHidden: true });
  return products.find((p) => p.id === id);
}

export async function getProductBySlug(
  slug: string,
  options?: { includeHidden?: boolean }
): Promise<Product | undefined> {
  const products = await listProducts(options);
  return products.find((p) => p.slug === slug);
}

export async function upsertProduct(product: Product): Promise<Product> {
  const normalized: Product = {
    ...product,
    isActive: product.isActive !== false,
  };
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("products").upsert(mapProductToRow(normalized));
    if (!error) return normalized;
  }
  const db = await readLocalDb();
  const idx = db.products.findIndex((p) => p.id === normalized.id);
  if (idx >= 0) db.products[idx] = normalized;
  else db.products.unshift(normalized);
  await writeLocalDb(db);
  return normalized;
}

export async function setProductActive(id: string, isActive: boolean): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("products").update({ is_active: isActive }).eq("id", id);
    if (!error) return true;
  }
  const db = await readLocalDb();
  const target = db.products.find((p) => p.id === id);
  if (!target) return false;
  target.isActive = isActive;
  await writeLocalDb(db);
  return true;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("products").delete().eq("id", id);
    if (!error) return true;
  }
  const db = await readLocalDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  await writeLocalDb(db);
  return db.products.length < before;
}

// ==================== ARTICLES ====================
export async function listArticles(): Promise<Article[]> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.from("articles").select("*").order("published_at", { ascending: false });
    if (!error && data && data.length > 0) {
      return data.map((r: Record<string, unknown>) => ({
        id: String(r.id),
        slug: String(r.slug),
        category_vi: String(r.category_vi),
        category_en: String(r.category_en),
        title_vi: String(r.title_vi),
        title_en: String(r.title_en),
        excerpt_vi: String(r.excerpt_vi),
        excerpt_en: String(r.excerpt_en),
        content_vi: String(r.content_vi),
        content_en: String(r.content_en),
        coverImage: String(r.cover_image),
        publishedAt: String(r.published_at),
        readTimeMinutes: Number(r.read_time_minutes ?? 4),
        featured: Boolean(r.featured),
      }));
    }
  }
  const db = await readLocalDb();
  return [...db.articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const articles = await listArticles();
  return articles.find((a) => a.slug === slug);
}

export async function upsertArticle(article: Article): Promise<Article> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("articles").upsert({
      id: article.id,
      slug: article.slug,
      category_vi: article.category_vi,
      category_en: article.category_en,
      title_vi: article.title_vi,
      title_en: article.title_en,
      excerpt_vi: article.excerpt_vi,
      excerpt_en: article.excerpt_en,
      content_vi: article.content_vi,
      content_en: article.content_en,
      cover_image: article.coverImage,
      published_at: article.publishedAt,
      read_time_minutes: article.readTimeMinutes,
      featured: article.featured,
    });
    if (!error) return article;
  }
  const db = await readLocalDb();
  const idx = db.articles.findIndex((a) => a.id === article.id);
  if (idx >= 0) db.articles[idx] = article;
  else db.articles.unshift(article);
  await writeLocalDb(db);
  return article;
}

export async function deleteArticle(id: string): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("articles").delete().eq("id", id);
    if (!error) return true;
  }
  const db = await readLocalDb();
  const before = db.articles.length;
  db.articles = db.articles.filter((a) => a.id !== id);
  await writeLocalDb(db);
  return db.articles.length < before;
}

// ==================== PROJECTS ====================
export async function listProjects(): Promise<ProjectCase[]> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.from("projects").select("*").order("year", { ascending: false });
    if (!error && data && data.length > 0) {
      return data.map(mapProjectFromRow);
    }
  }
  const db = await readLocalDb();
  return db.projects;
}

export async function upsertProject(project: ProjectCase): Promise<ProjectCase> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("projects").upsert(mapProjectToRow(project));
    if (!error) return project;
  }
  const db = await readLocalDb();
  const idx = db.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) db.projects[idx] = project;
  else db.projects.unshift(project);
  await writeLocalDb(db);
  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("projects").delete().eq("id", id);
    if (!error) return true;
  }
  const db = await readLocalDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  await writeLocalDb(db);
  return db.projects.length < before;
}

// ==================== SITE SETTINGS ====================
export async function getSiteSettings(): Promise<SiteSettings> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("site_settings")
      .select("data, updated_at")
      .eq("id", "default")
      .maybeSingle();
    if (!error && data && data.data) {
      return mergeSettings({
        ...(data.data as Partial<SiteSettings>),
        updatedAt: data.updated_at ? String(data.updated_at) : undefined,
      });
    }
  }
  const db = await readLocalDb();
  return mergeSettings(db.siteSettings);
}

export async function saveSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSiteSettings();
  const hotlineDisplay = patch.hotlineDisplay ?? current.hotlineDisplay;
  const phoneNorm = normalizePhoneToRaw(hotlineDisplay);
  const next: SiteSettings = {
    ...current,
    ...patch,
    hotlineDisplay,
    hotlineRaw: phoneNorm.raw,
    hotlineIntl: phoneNorm.intl,
    updatedAt: new Date().toISOString(),
  };

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("site_settings").upsert({
      id: "default",
      data: next,
      updated_at: next.updatedAt,
    });
    if (!error) return next;
  }

  const db = await readLocalDb();
  db.siteSettings = next;
  await writeLocalDb(db);
  return next;
}

// ==================== OEM & DEALER INQUIRIES ====================
export async function listOemInquiries(): Promise<OemInquiry[]> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb.from("oem_inquiries").select("*").order("created_at", { ascending: false });
    if (!error && data) {
      return data.map((r: Record<string, unknown>) => ({
        id: String(r.id),
        code: String(r.code),
        inquiryType: r.inquiry_type as OemInquiry["inquiryType"],
        customerName: String(r.customer_name),
        phone: String(r.phone),
        email: String(r.email ?? ""),
        company: String(r.company ?? ""),
        province: String(r.province ?? ""),
        estimatedVolume: String(r.estimated_volume ?? ""),
        specNotes: String(r.spec_notes ?? ""),
        attachmentRef: r.attachment_ref ? String(r.attachment_ref) : undefined,
        locale: (r.locale as "vi" | "en") ?? "vi",
        status: (r.status as LeadStatus) ?? "new",
        createdAt: String(r.created_at),
      }));
    }
  }
  const db = await readLocalDb();
  return [...db.oemInquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createOemInquiry(inquiry: OemInquiry): Promise<OemInquiry> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("oem_inquiries").insert({
      id: inquiry.id,
      code: inquiry.code,
      inquiry_type: inquiry.inquiryType,
      customer_name: inquiry.customerName,
      phone: inquiry.phone,
      email: inquiry.email,
      company: inquiry.company,
      province: inquiry.province,
      estimated_volume: inquiry.estimatedVolume,
      spec_notes: inquiry.specNotes,
      attachment_ref: inquiry.attachmentRef ?? null,
      locale: inquiry.locale,
      status: inquiry.status,
      created_at: inquiry.createdAt,
    });
    if (!error) return inquiry;
  }
  const db = await readLocalDb();
  db.oemInquiries.unshift(inquiry);
  await writeLocalDb(db);
  return inquiry;
}

export async function updateOemStatus(id: string, status: LeadStatus): Promise<boolean> {
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("oem_inquiries").update({ status }).eq("id", id);
    if (!error) return true;
  }
  const db = await readLocalDb();
  const target = db.oemInquiries.find((r) => r.id === id);
  if (!target) return false;
  target.status = status;
  await writeLocalDb(db);
  return true;
}

// ==================== MEDIA UPLOAD (KEEP ORIGINAL IMAGE, MAX 5MB) ====================
export async function uploadMediaFile(
  file: File,
  folder: string
): Promise<{ url: string; storageMode: "supabase-storage" | "local-data" }> {
  const extFromType: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };
  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "") || "general";
  const baseName = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "") || "image";
  const ext = extFromType[file.type] || ".jpg";
  const fileName = `${Date.now()}-${baseName}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const sb = getSupabase();
  if (sb) {
    const objectPath = `${safeFolder}/${fileName}`;
    const { error } = await sb.storage.from(MEDIA_BUCKET).upload(objectPath, buffer, {
      contentType: file.type,
      upsert: false,
    });
    if (!error) {
      const { data } = sb.storage.from(MEDIA_BUCKET).getPublicUrl(objectPath);
      return { url: data.publicUrl, storageMode: "supabase-storage" };
    }
    throw new Error(`Supabase Storage upload failed: ${error.message}`);
  }

  const targetDir = path.join(UPLOADS_DIR, safeFolder);
  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, fileName), buffer);
  return {
    url: `/api/uploads/${safeFolder}/${fileName}`,
    storageMode: "local-data",
  };
}

// ==================== HEALTH CHECK & ONE-CLICK SUPABASE SYNC ====================
export async function checkDatabaseHealth(): Promise<{
  storageMode: "supabase" | "local-json";
  dbReachable: boolean;
}> {
  const sb = getSupabase();
  if (!sb) {
    return { storageMode: "local-json", dbReachable: true };
  }
  const { error } = await sb.from("products").select("id").limit(1);
  return { storageMode: "supabase", dbReachable: !error };
}

export async function syncLocalToSupabase(): Promise<{
  ok: boolean;
  error?: string;
  counts?: { products: number; articles: number; projects: number; settings: number };
}> {
  const sb = getSupabase();
  if (!sb) {
    return {
      ok: false,
      error: "Chưa cấu hình NEXT_PUBLIC_SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const db = await readLocalDb();
  const productRows = db.products.map(mapProductToRow);
  const articleRows = db.articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    category_vi: a.category_vi,
    category_en: a.category_en,
    title_vi: a.title_vi,
    title_en: a.title_en,
    excerpt_vi: a.excerpt_vi,
    excerpt_en: a.excerpt_en,
    content_vi: a.content_vi,
    content_en: a.content_en,
    cover_image: a.coverImage,
    published_at: a.publishedAt,
    read_time_minutes: a.readTimeMinutes,
    featured: a.featured,
  }));
  const projectRows = db.projects.map(mapProjectToRow);

  const { error: prodErr } = await sb.from("products").upsert(productRows);
  if (prodErr) return { ok: false, error: `Lỗi đồng bộ Sản phẩm: ${prodErr.message}` };

  const { error: artErr } = await sb.from("articles").upsert(articleRows);
  if (artErr) return { ok: false, error: `Lỗi đồng bộ Tin tức: ${artErr.message}` };

  const { error: prjErr } = await sb.from("projects").upsert(projectRows);
  if (prjErr) return { ok: false, error: `Lỗi đồng bộ Dự án: ${prjErr.message}` };

  const { error: setErr } = await sb.from("site_settings").upsert({
    id: "default",
    data: db.siteSettings,
    updated_at: new Date().toISOString(),
  });
  if (setErr) return { ok: false, error: `Lỗi đồng bộ Cài đặt: ${setErr.message}` };

  return {
    ok: true,
    counts: {
      products: productRows.length,
      articles: articleRows.length,
      projects: projectRows.length,
      settings: 1,
    },
  };
}
