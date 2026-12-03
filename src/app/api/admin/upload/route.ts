import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { uploadMediaFile } from "@/lib/store";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_FOLDERS = new Set(["products", "articles", "projects", "banners"]);
const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Dữ liệu upload không hợp lệ" }, { status: 400 });
  }

  const file = formData.get("file");
  const rawFolder = String(formData.get("folder") || "products");
  const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "products";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Vui lòng chọn file ảnh để tải lên" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WebP" },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Dung lượng ảnh tối đa 5MB. Vui lòng chọn ảnh nhẹ hơn." },
      { status: 400 }
    );
  }

  try {
    const result = await uploadMediaFile(file, folder);
    return NextResponse.json({
      ok: true,
      url: result.url,
      size: file.size,
      storageMode: result.storageMode,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
