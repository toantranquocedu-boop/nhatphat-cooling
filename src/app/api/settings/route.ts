import { NextResponse } from "next/server";
import { DEFAULT_SITE_SETTINGS } from "@/config/brand";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteSettings, saveSiteSettings } from "@/lib/store";
import type { SiteSettings } from "@/types";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as Partial<SiteSettings> & { reset?: boolean };
  if (body.reset) {
    const restored = await saveSiteSettings(DEFAULT_SITE_SETTINGS);
    return NextResponse.json({ ok: true, settings: restored });
  }
  const saved = await saveSiteSettings(body);
  return NextResponse.json({ ok: true, settings: saved });
}
