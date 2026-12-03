import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const UPLOADS_ROOT = path.resolve(process.cwd(), "data", "uploads");

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function GET(
  _req: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Chặn path traversal (..)
  if (segments.some((s) => s === ".." || s.includes("\\") || s.includes("/"))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const targetPath = path.resolve(UPLOADS_ROOT, ...segments);
  if (!targetPath.startsWith(UPLOADS_ROOT + path.sep)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const data = await fs.readFile(targetPath);
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_MAP[ext] || "application/octet-stream";
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
