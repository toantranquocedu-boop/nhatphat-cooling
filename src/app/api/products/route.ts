import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getProductById, listProducts, upsertProduct } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { Product } from "@/types";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const wantAll = url.searchParams.get("all") === "1";
  const includeHidden = wantAll ? await isAdminAuthenticated() : false;
  const products = await listProducts({ includeHidden });
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as Partial<Product>;
  if (!body.model || !body.name_vi || !body.category) {
    return NextResponse.json({ error: "Thiếu Model, Tên sản phẩm hoặc Danh mục" }, { status: 400 });
  }

  const existing = body.id ? await getProductById(body.id) : undefined;
  const id = body.id || `np-${Date.now()}`;
  const slug = body.slug || existing?.slug || slugify(`${body.name_vi}-${body.model}`);

  const product: Product = {
    ...(existing || {}),
    id,
    slug,
    model: body.model.trim(),
    category: body.category,
    name_vi: body.name_vi.trim(),
    name_en: (body.name_en || existing?.name_en || body.name_vi).trim(),
    summary_vi: body.summary_vi ?? existing?.summary_vi ?? "",
    summary_en: body.summary_en ?? existing?.summary_en ?? body.summary_vi ?? "",
    image: body.image || existing?.image || "/images/products/upright-inox.jpg",
    gallery: body.gallery ?? existing?.gallery,
    featured: body.featured !== undefined ? Boolean(body.featured) : Boolean(existing?.featured),
    isActive: body.isActive !== undefined ? Boolean(body.isActive) : existing?.isActive !== false,
    dimensions: body.dimensions ?? existing?.dimensions ?? "1200x750x850mm",
    capacityLiters:
      body.capacityLiters !== undefined ? Number(body.capacityLiters) : existing?.capacityLiters ?? 0,
    weightKg: body.weightKg ?? existing?.weightKg ?? "",
    tempRange: body.tempRange ?? existing?.tempRange ?? "0°C ~ 10°C",
    tempMode: body.tempMode || existing?.tempMode || "chiller",
    totalPower: body.totalPower ?? existing?.totalPower ?? "",
    compressor: body.compressor ?? existing?.compressor ?? "Donper",
    refrigerantVoltage:
      body.refrigerantVoltage ?? existing?.refrigerantVoltage ?? "R290 | 220V/50Hz",
    materialAndCoil_vi:
      body.materialAndCoil_vi ?? existing?.materialAndCoil_vi ?? "Inox 201 phủ Nano / Quạt gió",
    materialAndCoil_en:
      body.materialAndCoil_en ?? existing?.materialAndCoil_en ?? "Nano-Coated SUS201 / Fan Cooling",
    doorType: body.doorType || existing?.doorType || "inox",
    doorCount: body.doorCount !== undefined ? Number(body.doorCount) : existing?.doorCount ?? 2,
    coolingType: body.coolingType || existing?.coolingType || "fan",
    coolDownTime_vi: body.coolDownTime_vi ?? existing?.coolDownTime_vi ?? "≤ 45 phút",
    coolDownTime_en: body.coolDownTime_en ?? existing?.coolDownTime_en ?? "≤ 45 mins",
    designHighlights_vi: body.designHighlights_vi ?? existing?.designHighlights_vi ?? [],
    designHighlights_en: body.designHighlights_en ?? existing?.designHighlights_en ?? [],
    operationFeatures_vi: body.operationFeatures_vi ?? existing?.operationFeatures_vi ?? [],
    operationFeatures_en: body.operationFeatures_en ?? existing?.operationFeatures_en ?? [],
    capacityDisplay_vi: body.capacityDisplay_vi ?? existing?.capacityDisplay_vi,
    capacityDisplay_en: body.capacityDisplay_en ?? existing?.capacityDisplay_en,
    doorConfigDisplay_vi: body.doorConfigDisplay_vi ?? existing?.doorConfigDisplay_vi,
    doorConfigDisplay_en: body.doorConfigDisplay_en ?? existing?.doorConfigDisplay_en,
    accessories: body.accessories ?? existing?.accessories,
    operationGuide_vi: body.operationGuide_vi ?? existing?.operationGuide_vi,
    operationGuide_en: body.operationGuide_en ?? existing?.operationGuide_en,
    warrantyNote_vi: body.warrantyNote_vi ?? existing?.warrantyNote_vi,
    warrantyNote_en: body.warrantyNote_en ?? existing?.warrantyNote_en,
    createdAt: body.createdAt || existing?.createdAt || new Date().toISOString(),
  };

  const saved = await upsertProduct(product);
  return NextResponse.json({ product: saved });
}
