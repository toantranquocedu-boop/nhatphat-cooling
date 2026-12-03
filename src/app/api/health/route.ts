import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const health = await checkDatabaseHealth();
  return NextResponse.json(
    {
      ok: health.dbReachable,
      storageMode: health.storageMode,
      dbReachable: health.dbReachable,
      timestamp: new Date().toISOString(),
    },
    {
      status: health.dbReachable ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
