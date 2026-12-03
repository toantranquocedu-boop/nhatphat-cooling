"use client";

import React, { useRef, useState } from "react";
import { Image as ImageIcon, Loader2, Upload } from "lucide-react";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export function ImageUploadField({
  label,
  value,
  folder,
  onChange,
  previewHeight = "h-20",
}: {
  label: string;
  value: string;
  folder: "products" | "articles" | "projects" | "banners";
  onChange: (newUrl: string) => void;
  previewHeight?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadNote, setUploadNote] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError("");
    setUploadNote("");

    if (!ALLOWED_TYPES.has(file.type)) {
      setError("Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WebP.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Dung lượng ảnh vượt quá 5MB. Vui lòng chọn ảnh nhẹ hơn.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setError(data.error || "Tải ảnh lên thất bại.");
        return;
      }

      onChange(data.url);
      const sizeKb = Math.max(1, Math.round((file.size || 0) / 1024));
      setUploadNote(`Đã tải ảnh gốc (${sizeKb} KB)`);
    } catch {
      setError("Lỗi kết nối khi tải ảnh lên.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-steel-600 block">{label}</label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div
          className={`w-24 ${previewHeight} rounded-lg border border-steel-200 bg-white flex items-center justify-center overflow-hidden shrink-0`}
        >
          {value ? (
            <img src={value} alt="Preview" className="w-full h-full object-contain p-1" />
          ) : (
            <ImageIcon className="w-6 h-6 text-steel-300" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-brand-500 bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold transition disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              {uploading ? "Đang tải lên..." : "Tải ảnh từ máy (≤ 5MB)"}
            </button>
            {uploadNote && (
              <span className="text-[11px] font-semibold text-emerald-700">{uploadNote}</span>
            )}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... hoặc dán URL ảnh"
            className="w-full border border-steel-300 rounded-lg px-3 py-1.5 spec-mono text-xs outline-none focus:border-brand-500"
          />
          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
