import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminPassword,
  isAdminAuthenticated,
} from "@/lib/auth";
import { isSupabaseEnabled } from "@/lib/store";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  const sbEnabled = isSupabaseEnabled();
  return NextResponse.json({
    authenticated,
    storageMode: sbEnabled ? "supabase" : "local-json",
    uploadMode: sbEnabled ? "supabase-storage" : "local-data",
    emailMode: process.env.RESEND_API_KEY ? "resend" : "log-preview",
    isDefaultPassword: getAdminPassword() === "nhatphat@2026",
  });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { password?: string };
  if (!body.password || body.password !== getAdminPassword()) {
    return NextResponse.json({ error: "Sai mật khẩu quản trị" }, { status: 401 });
  }
  const token = createSessionToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
