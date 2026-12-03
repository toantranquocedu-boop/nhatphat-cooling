import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { isSupabaseEnabled, syncLocalToSupabase } from "@/lib/store";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseEnabled()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Chưa kết nối Supabase. Hãy điền NEXT_PUBLIC_SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY vào .env.local (xem file SUPABASE_SETUP.md).",
      },
      { status: 400 }
    );
  }

  const result = await syncLocalToSupabase();
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 500 });
  }

  return NextResponse.json(result);
}
