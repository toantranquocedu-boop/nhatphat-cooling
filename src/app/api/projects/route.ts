import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { listProjects, upsertProject } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { ProjectCase } from "@/types";

export async function GET() {
  const projects = await listProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as Partial<ProjectCase>;
  if (!body.title_vi?.trim()) {
    return NextResponse.json({ error: "Thiếu tiêu đề dự án (Tiếng Việt)" }, { status: 400 });
  }
  const id = body.id || `prj-${Date.now()}`;
  const project: ProjectCase = {
    id,
    slug: body.slug || slugify(body.title_vi),
    title_vi: body.title_vi.trim(),
    title_en: (body.title_en || body.title_vi).trim(),
    clientType_vi: body.clientType_vi?.trim() || "Nhà hàng & Bếp công nghiệp",
    clientType_en: body.clientType_en?.trim() || body.clientType_vi?.trim() || "Restaurant & Commercial Kitchen",
    location_vi: body.location_vi?.trim() || "Hà Nội",
    location_en: body.location_en?.trim() || body.location_vi?.trim() || "Hanoi, Vietnam",
    summary_vi: body.summary_vi?.trim() || "",
    summary_en: body.summary_en?.trim() || body.summary_vi?.trim() || "",
    equipmentList_vi: Array.isArray(body.equipmentList_vi) ? body.equipmentList_vi : [],
    equipmentList_en: Array.isArray(body.equipmentList_en) ? body.equipmentList_en : [],
    image: body.image || "/images/factory/hero-industrial.jpg",
    year: body.year?.trim() || new Date().getFullYear().toString(),
  };

  const saved = await upsertProject(project);
  return NextResponse.json({ project: saved });
}
