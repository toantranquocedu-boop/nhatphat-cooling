"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  CloudUpload,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Factory,
  FileText,
  Lock,
  LogOut,
  Mail,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import { BRAND, DEFAULT_SITE_SETTINGS } from "@/config/brand";
import { CATEGORIES } from "@/data/seed-products";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type {
  Article,
  CategorySlug,
  CoolingType,
  DoorType,
  LeadStatus,
  OemInquiry,
  Product,
  ProjectCase,
  SiteSettings,
  TempMode,
} from "@/types";

type AdminTab = "inquiries" | "products" | "articles" | "projects" | "settings";

const STATUS_OPTIONS: { value: LeadStatus; label: string; badge: string }[] = [
  { value: "new", label: "Mới", badge: "bg-red-100 text-red-700" },
  { value: "contacted", label: "Đã liên hệ", badge: "bg-amber-100 text-amber-800" },
  { value: "consulting", label: "Đang tư vấn", badge: "bg-brand-100 text-brand-700" },
  { value: "closed", label: "Hoàn tất", badge: "bg-emerald-100 text-emerald-700" },
];

type EditingProjectDraft = Partial<ProjectCase> & {
  equipmentTextVi?: string;
  equipmentTextEn?: string;
};

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState("local-json");
  const [uploadMode, setUploadMode] = useState("local-data");
  const [emailMode, setEmailMode] = useState("log-preview");
  const [isDefaultPassword, setIsDefaultPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<AdminTab>("inquiries");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [syncing, setSyncing] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<OemInquiry[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [projects, setProjects] = useState<ProjectCase[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [productSearch, setProductSearch] = useState("");

  // Modals
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [editingProject, setEditingProject] = useState<EditingProjectDraft | null>(null);
  const [saving, setSaving] = useState(false);

  function showNotice(type: "ok" | "err", text: string) {
    setNotice({ type, text });
  }

  async function checkAuth() {
    const res = await fetch("/api/admin/auth");
    const data = await res.json();
    setAuthenticated(Boolean(data.authenticated));
    setStorageMode(data.storageMode || "local-json");
    setUploadMode(data.uploadMode || "local-data");
    setEmailMode(data.emailMode || "log-preview");
    setIsDefaultPassword(Boolean(data.isDefaultPassword));
    setAuthChecked(true);
    if (data.authenticated) {
      await loadAllData();
    }
  }

  async function loadAllData() {
    setLoading(true);
    try {
      const [pRes, oRes, aRes, prjRes, setRes] = await Promise.all([
        fetch("/api/products?all=1"),
        fetch("/api/oem"),
        fetch("/api/articles"),
        fetch("/api/projects"),
        fetch("/api/settings"),
      ]);
      const [pData, oData, aData, prjData, setData] = await Promise.all([
        pRes.json(),
        oRes.json(),
        aRes.json(),
        prjRes.json(),
        setRes.json(),
      ]);
      setProducts(pData.products || []);
      setInquiries(oData.inquiries || []);
      setArticles(aData.articles || []);
      setProjects(prjData.projects || []);
      if (setData.settings) setSettings(setData.settings);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setLoginError(d.error || "Đăng nhập thất bại");
      return;
    }
    setPassword("");
    setAuthenticated(true);
    await loadAllData();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function handleSyncSupabase() {
    setSyncing(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/sync-supabase", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        showNotice("err", data.error || "Đồng bộ Supabase thất bại.");
        return;
      }
      const c = data.counts;
      showNotice(
        "ok",
        `Đã đồng bộ thành công lên Supabase: ${c.products} sản phẩm, ${c.articles} bài viết, ${c.projects} dự án và cài đặt chung.`
      );
      await loadAllData();
    } catch {
      showNotice("err", "Lỗi kết nối khi đồng bộ Supabase.");
    } finally {
      setSyncing(false);
    }
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    await fetch(`/api/oem/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setInquiries((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  }

  async function toggleProductActive(p: Product) {
    const nextActive = p.isActive === false;
    const res = await fetch(`/api/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: nextActive }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((item) => (item.id === p.id ? { ...item, isActive: nextActive } : item))
      );
      showNotice(
        "ok",
        nextActive
          ? `Đã bật hiển thị model ${p.model} trên web.`
          : `Đã ẩn model ${p.model} khỏi web khách hàng.`
      );
    }
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProduct) return;
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      if (res.ok) {
        setEditingProduct(null);
        await loadAllData();
        showNotice("ok", `Đã lưu sản phẩm ${editingProduct.model || ""}.`);
      } else {
        const d = await res.json().catch(() => ({}));
        showNotice("err", d.error || "Lưu sản phẩm thất bại.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!window.confirm("Xóa vĩnh viễn sản phẩm này khỏi danh mục? (Gợi ý: bạn có thể dùng nút Ẩn để giữ lại thông số)")) {
      return;
    }
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    await loadAllData();
    showNotice("ok", "Đã xóa sản phẩm.");
  }

  async function saveArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!editingArticle) return;
    setSaving(true);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingArticle),
      });
      if (res.ok) {
        setEditingArticle(null);
        await loadAllData();
        showNotice("ok", "Đã lưu bài viết SEO.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteArticle(id: string) {
    if (!window.confirm("Xóa bài viết này?")) return;
    await fetch(`/api/articles/${id}`, { method: "DELETE" });
    await loadAllData();
    showNotice("ok", "Đã xóa bài viết.");
  }

  function openProjectModal(prj?: ProjectCase) {
    if (prj) {
      setEditingProject({
        ...prj,
        equipmentTextVi: (prj.equipmentList_vi || []).join("\n"),
        equipmentTextEn: (prj.equipmentList_en || []).join("\n"),
      });
    } else {
      setEditingProject({
        title_vi: "",
        title_en: "",
        clientType_vi: "Nhà hàng & Bếp trung tâm",
        clientType_en: "Restaurant & Central Kitchen",
        location_vi: "Hà Nội",
        location_en: "Hanoi",
        year: new Date().getFullYear().toString(),
        summary_vi: "",
        summary_en: "",
        image: "/images/factory/hero-industrial.jpg",
        equipmentTextVi: "",
        equipmentTextEn: "",
      });
    }
  }

  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProject) return;
    setSaving(true);
    try {
      const payload: Partial<ProjectCase> = {
        ...editingProject,
        equipmentList_vi: (editingProject.equipmentTextVi || "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        equipmentList_en: (editingProject.equipmentTextEn || "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setEditingProject(null);
        await loadAllData();
        showNotice("ok", "Đã lưu dự án tiêu biểu.");
      } else {
        const d = await res.json().catch(() => ({}));
        showNotice("err", d.error || "Lưu dự án thất bại.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!window.confirm("Xóa dự án này khỏi trang chủ?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    await loadAllData();
    showNotice("ok", "Đã xóa dự án.");
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.settings) {
        setSettings(data.settings);
        showNotice("ok", "Đã lưu Cài đặt chung & Banner trang chủ.");
      } else {
        showNotice("err", "Lưu cài đặt thất bại.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleResetSettings() {
    if (!window.confirm("Khôi phục toàn bộ Hotline, Email, Địa chỉ & Banner về mặc định?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.settings) {
        setSettings(data.settings);
        showNotice("ok", "Đã khôi phục cài đặt mặc định của Nhật Phát.");
      }
    } finally {
      setSaving(false);
    }
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-steel-950 text-white">
        Đang tải hệ thống quản trị...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-steel-950 flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl space-y-5"
        >
          <div className="text-center space-y-2">
            <img src={BRAND.logoPath} alt="Logo" className="h-11 mx-auto object-contain" />
            <h1 className="text-xl font-extrabold text-steel-900">
              Hệ Thống Quản Trị Nhật Phát
            </h1>
            <p className="text-xs text-steel-500">
              Quản lý Sản phẩm · Dự án · Liên hệ / OEM · Tin tức SEO · Cài đặt chung
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              {loginError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-steel-700 mb-1.5">
              Mật khẩu quản trị (ADMIN_PASSWORD)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-steel-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mặc định local: nhatphat@2026"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-steel-300 text-sm focus:border-brand-500 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-lg transition"
          >
            Đăng nhập Admin
          </button>

          <div className="text-center">
            <Link href="/vi" className="text-xs font-semibold text-steel-500 hover:text-brand-600">
              ← Quay lại trang chủ {BRAND.domain}
            </Link>
          </div>
        </form>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return `${p.model} ${p.name_vi} ${p.name_en} ${p.dimensions}`.toLowerCase().includes(q);
  });

  const activeCount = products.filter((p) => p.isActive !== false).length;
  const hiddenCount = products.length - activeCount;

  return (
    <div className="min-h-screen bg-surface-canvas">
      {/* Top Admin Header */}
      <header className="bg-steel-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-white px-2.5 py-1 rounded">
              <img src={BRAND.logoPath} alt="Logo" className="h-7 w-auto" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base block leading-tight">
                Admin CMS & Lead Center
              </span>
              <span className="text-[11px] text-steel-400">
                Vận hành web Điện Lạnh Nhật Phát
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="hidden lg:flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg spec-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  storageMode === "supabase" ? "bg-emerald-400" : "bg-sky-400"
                }`}
              />
              <Database className="w-3.5 h-3.5 text-ice-400" />
              <span>DB: {storageMode}</span>
              <span className="text-white/25 mx-1">|</span>
              <span className="hidden xl:inline">Ảnh: {uploadMode}</span>
              <span className="hidden xl:inline text-white/25 mx-1">|</span>
              <Mail className="w-3.5 h-3.5 text-ice-400" />
              <span>Email: {emailMode}</span>
            </div>

            <button
              type="button"
              onClick={handleSyncSupabase}
              disabled={syncing}
              title="Đẩy toàn bộ dữ liệu sản phẩm, bài viết, dự án & cài đặt lên Supabase"
              className="inline-flex items-center gap-1.5 min-h-[36px] bg-brand-500/30 hover:bg-brand-500/50 border border-sky-400/35 text-sky-100 px-3 py-1.5 rounded-lg font-bold transition disabled:opacity-60"
            >
              <CloudUpload className={`w-3.5 h-3.5 ${syncing ? "animate-pulse" : ""}`} />
              {syncing ? "Đang đồng bộ..." : "Đồng bộ Supabase"}
            </button>
            <Link
              href="/vi"
              className="inline-flex items-center gap-1 min-h-[36px] text-steel-200 hover:text-white px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Xem Web
            </Link>
            <div className="border-l border-white/15 pl-2">
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 min-h-[36px] bg-red-500/20 hover:bg-red-500/35 border border-red-400/20 text-red-200 px-3 py-1.5 rounded-lg font-semibold transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Thoát
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Security Reminder Banner if still using default password */}
        {isDefaultPassword && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl px-4 py-3 text-xs flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Đang dùng mật khẩu mặc định <code className="font-bold">nhatphat@2026</code> — nhớ
              đổi biến <code className="font-bold">ADMIN_PASSWORD</code> trong{" "}
              <code className="font-bold">.env</code> / Vercel trước khi đưa web lên online chính
              thức.
            </span>
          </div>
        )}

        {/* Action Feedback Banner */}
        {notice && (
          <div
            className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 border ${
              notice.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <span className="flex items-center gap-2">
              {notice.type === "ok" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              )}
              {notice.text}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs underline opacity-75 hover:opacity-100 shrink-0"
            >
              Đóng
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Liên hệ & Hợp tác OEM",
              val: inquiries.length,
              sub: `${inquiries.filter((q) => q.status === "new").length} mới`,
              icon: Factory,
            },
            {
              label: "Tổng số mã sản phẩm",
              val: products.length,
              sub: hiddenCount > 0 ? `${activeCount} hiện · ${hiddenCount} ẩn` : "Đang hiển thị đủ",
              icon: Package,
            },
            {
              label: "Bài viết kiến thức SEO",
              val: articles.length,
              sub: "Đã xuất bản",
              icon: FileText,
            },
            {
              label: "Dự án tiêu biểu",
              val: projects.length,
              sub: "Hiển thị trang chủ",
              icon: Briefcase,
            },
          ].map((k, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-steel-200/90 hover:border-brand-300 transition p-4 flex items-center justify-between shadow-sm"
            >
              <div>
                <p className="text-xs text-steel-600 font-semibold">{k.label}</p>
                <p className="text-2xl font-extrabold text-steel-900 spec-mono mt-1">{k.val}</p>
                <p className="text-[11px] text-brand-600 font-semibold">{k.sub}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center shrink-0">
                <k.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs (5 Tabs — Unified Segmented Control Tray) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="bg-white p-1.5 rounded-xl border border-steel-200/90 shadow-sm flex flex-wrap gap-1">
            {(
              [
                { id: "inquiries", label: `Liên hệ & OEM (${inquiries.length})`, icon: Factory },
                { id: "products", label: `Sản phẩm (${products.length})`, icon: Package },
                { id: "articles", label: `Tin tức SEO (${articles.length})`, icon: FileText },
                { id: "projects", label: `Dự án (${projects.length})`, icon: Briefcase },
                { id: "settings", label: "Cài đặt chung", icon: Settings },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
                  tab === t.id
                    ? "bg-brand-500 text-white shadow-sm"
                    : "text-steel-600 hover:bg-surface-subtle hover:text-brand-700"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={loadAllData}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-steel-700 hover:text-brand-700 hover:border-brand-300 bg-white border border-steel-200/90 shadow-sm px-3.5 py-2 rounded-xl transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Làm mới
          </button>
        </div>

        {/* TAB 1: CONTACT, OEM & DEALER INQUIRIES */}
        {tab === "inquiries" && (
          <div className="bg-white rounded-xl border border-steel-200 overflow-hidden shadow-sm">
            {inquiries.length === 0 ? (
              <div className="p-10 text-center text-sm text-steel-500">
                Chưa có thông tin liên hệ hoặc hồ sơ hợp tác OEM / Đại lý nào.
              </div>
            ) : (
              <div className="divide-y divide-steel-100">
                {inquiries.map((q) => (
                  <div key={q.id} className="p-5 flex flex-col lg:flex-row gap-4 justify-between">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="spec-mono text-xs font-bold bg-brand-600 text-white px-2 py-0.5 rounded">
                          {q.code}
                        </span>
                        <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-steel-100 text-steel-700">
                          {q.inquiryType}
                        </span>
                        <strong className="text-steel-900">{q.customerName}</strong>
                        <span className="spec-mono text-brand-600 font-bold">{q.phone}</span>
                        {q.email && <span className="text-steel-500">· {q.email}</span>}
                      </div>
                      <p className="text-xs text-steel-500">
                        {q.company || "—"} · {q.province || "—"} · Quy mô: {q.estimatedVolume || "—"} ·{" "}
                        {new Date(q.createdAt).toLocaleString("vi-VN")}
                      </p>
                      <p className="text-xs bg-steel-50 p-2.5 rounded border border-steel-100 text-steel-700">
                        {q.specNotes}
                      </p>
                      {q.attachmentRef && (
                        <a
                          href={q.attachmentRef}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-brand-600 underline inline-block"
                        >
                          Link tài liệu / bản vẽ: {q.attachmentRef}
                        </a>
                      )}
                    </div>
                    <div className="shrink-0">
                      <select
                        value={q.status}
                        onChange={(e) => updateLeadStatus(q.id, e.target.value as LeadStatus)}
                        className="rounded-lg border border-steel-300 px-3 py-1.5 text-xs font-bold bg-white"
                      >
                        {STATUS_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PRODUCTS CRUD + VISIBILITY TOGGLE */}
        {tab === "products" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <input
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Tìm theo model, tên sản phẩm, kích thước..."
                className="flex-1 max-w-md rounded-lg border border-steel-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() =>
                  setEditingProduct({
                    category: "upright-inox",
                    tempMode: "freezer",
                    doorType: "inox",
                    doorCount: 2,
                    coolingType: "fan",
                    refrigerantVoltage: "R290 | 220V/50Hz",
                    image: "/images/products/upright-inox.jpg",
                    featured: false,
                    isActive: true,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold px-4 py-2 rounded-lg text-sm"
              >
                <Plus className="w-4 h-4" />
                Thêm sản phẩm mới
              </button>
            </div>

            <div className="bg-white rounded-xl border border-steel-200 overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-steel-50 text-steel-600 border-b border-steel-200">
                  <tr>
                    <th className="px-4 py-3">Ảnh</th>
                    <th className="px-4 py-3">Model</th>
                    <th className="px-4 py-3">Tên sản phẩm (VI / EN)</th>
                    <th className="px-4 py-3">Kích thước / Dung tích</th>
                    <th className="px-4 py-3">Dải nhiệt / CS</th>
                    <th className="px-4 py-3">Hiển thị</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-100">
                  {filteredProducts.map((p) => {
                    const visible = p.isActive !== false;
                    return (
                      <tr
                        key={p.id}
                        className={`hover:bg-steel-50/70 transition ${visible ? "" : "opacity-55 bg-steel-50"}`}
                      >
                        <td className="px-4 py-2.5">
                          <img
                            src={p.image}
                            alt={p.model}
                            className="w-11 h-11 rounded border border-steel-200 bg-white object-contain p-0.5"
                          />
                        </td>
                        <td className="px-4 py-3 spec-mono font-bold text-brand-700 whitespace-nowrap">
                          {p.model}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-steel-900">{p.name_vi}</p>
                          <p className="text-xs text-steel-500">{p.name_en}</p>
                        </td>
                        <td className="px-4 py-3 spec-mono text-xs whitespace-nowrap">
                          {p.dimensions} · {p.capacityLiters}L
                        </td>
                        <td className="px-4 py-3 spec-mono text-xs whitespace-nowrap">
                          {p.tempRange} · {p.totalPower}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleProductActive(p)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                              visible
                                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                                : "bg-steel-200 text-steel-600 hover:bg-steel-300"
                            }`}
                          >
                            {visible ? (
                              <>
                                <Eye className="w-3 h-3" />
                                Đang hiện
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3 h-3" />
                                Đang ẩn
                              </>
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(p)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Xóa
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: SEO ARTICLES CRUD */}
        {tab === "articles" && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setEditingArticle({
                    category_vi: "Kiến thức điện lạnh",
                    category_en: "Technical Insights",
                    coverImage: "/images/factory/oem-factory.jpg",
                    publishedAt: new Date().toISOString().slice(0, 10),
                    readTimeMinutes: 4,
                    featured: true,
                  })
                }
                className="inline-flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold px-4 py-2 rounded-lg text-sm"
              >
                <Plus className="w-4 h-4" />
                Viết bài SEO mới
              </button>
            </div>

            <div className="bg-white rounded-xl border border-steel-200 divide-y divide-steel-100 shadow-sm">
              {articles.map((a) => (
                <div key={a.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={a.coverImage}
                      alt={a.title_vi}
                      className="w-14 h-12 rounded-lg object-cover border border-steel-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-steel-900 text-sm truncate">{a.title_vi}</p>
                      <p className="text-xs text-steel-500 mt-0.5 truncate">
                        {a.title_en} · <span className="spec-mono">{a.publishedAt}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingArticle(a)}
                      className="text-xs font-bold text-brand-600 hover:underline"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteArticle(a.id)}
                      className="text-xs font-bold text-red-600 hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: DEPLOYED PROJECTS CRUD */}
        {tab === "projects" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-steel-600">
                Hiển thị trong mục <strong>Dự án tiêu biểu</strong> trên trang chủ VI/EN.
              </p>
              <button
                type="button"
                onClick={() => openProjectModal()}
                className="inline-flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold px-4 py-2 rounded-lg text-sm shrink-0"
              >
                <Plus className="w-4 h-4" />
                Thêm dự án mới
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((prj) => (
                <div
                  key={prj.id}
                  className="bg-white rounded-xl border border-steel-200 overflow-hidden shadow-sm flex flex-col sm:flex-row"
                >
                  <img
                    src={prj.image}
                    alt={prj.title_vi}
                    className="w-full sm:w-40 h-40 sm:h-auto object-cover bg-steel-100 shrink-0"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                          {prj.clientType_vi}
                        </span>
                        <span className="spec-mono text-steel-400">{prj.year}</span>
                      </div>
                      <h3 className="font-bold text-steel-900 text-sm leading-snug">
                        {prj.title_vi}
                      </h3>
                      <p className="text-xs text-steel-500">{prj.location_vi}</p>
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-steel-100">
                      <button
                        type="button"
                        onClick={() => openProjectModal(prj)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(prj.id)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SITE SETTINGS */}
        {tab === "settings" && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Block 1: Contact & Factory Info */}
              <div className="bg-white rounded-xl border border-steel-200/90 p-6 shadow-sm space-y-4">
                <h2 className="text-base font-extrabold text-steel-900 border-b border-steel-100 pb-3">
                  Thông tin liên hệ & Nhà máy
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs font-bold text-steel-600">Hotline hiển thị *</label>
                    <input
                      required
                      value={settings.hotlineDisplay}
                      onChange={(e) =>
                        setSettings({ ...settings, hotlineDisplay: e.target.value })
                      }
                      className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1 spec-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Email liên hệ *</label>
                    <input
                      type="email"
                      required
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                <div className="text-sm">
                  <label className="text-xs font-bold text-steel-600">Đường dẫn Zalo</label>
                  <input
                    value={settings.zaloUrl}
                    onChange={(e) => setSettings({ ...settings, zaloUrl: e.target.value })}
                    className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1 spec-mono text-xs"
                  />
                </div>

                <div className="text-sm">
                  <label className="text-xs font-bold text-steel-600">Địa chỉ nhà máy (VI)</label>
                  <input
                    value={settings.factoryAddressVi}
                    onChange={(e) =>
                      setSettings({ ...settings, factoryAddressVi: e.target.value })
                    }
                    className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1"
                  />
                </div>

                <div className="text-sm">
                  <label className="text-xs font-bold text-steel-600">Factory Address (EN)</label>
                  <input
                    value={settings.factoryAddressEn}
                    onChange={(e) =>
                      setSettings({ ...settings, factoryAddressEn: e.target.value })
                    }
                    className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs font-bold text-steel-600">Giờ làm việc (VI)</label>
                    <input
                      value={settings.workingHoursVi}
                      onChange={(e) =>
                        setSettings({ ...settings, workingHoursVi: e.target.value })
                      }
                      className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Working Hours (EN)</label>
                    <input
                      value={settings.workingHoursEn}
                      onChange={(e) =>
                        setSettings({ ...settings, workingHoursEn: e.target.value })
                      }
                      className="w-full min-h-[42px] border border-steel-300/90 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Block 2: Home Hero Banner */}
              <div className="bg-white rounded-xl border border-steel-200/90 p-6 shadow-sm space-y-4">
                <h2 className="text-base font-extrabold text-steel-900 border-b border-steel-100 pb-3">
                  Banner trang chủ (Hero)
                </h2>

                <ImageUploadField
                  label="Ảnh nền Banner trang chủ"
                  value={settings.heroBannerImage}
                  folder="banners"
                  previewHeight="h-16"
                  onChange={(url) => setSettings({ ...settings, heroBannerImage: url })}
                />

                <p className="text-[11px] text-steel-500">
                  Các ô chữ bên dưới có thể <strong>để trống</strong> nếu muốn giữ nguyên tiêu đề
                  chuẩn mặc định của hệ thống.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs font-bold text-steel-600">Tiêu đề chính (VI)</label>
                    <input
                      value={settings.heroTitleVi || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroTitleVi: e.target.value })
                      }
                      placeholder="Để trống = dùng mặc định"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Hero Title (EN)</label>
                    <input
                      value={settings.heroTitleEn || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroTitleEn: e.target.value })
                      }
                      placeholder="Blank = default"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Dòng nhấn xanh (VI)</label>
                    <input
                      value={settings.heroTitleHighlightVi || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroTitleHighlightVi: e.target.value })
                      }
                      placeholder="Để trống = dùng mặc định"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Highlight Line (EN)</label>
                    <input
                      value={settings.heroTitleHighlightEn || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroTitleHighlightEn: e.target.value })
                      }
                      placeholder="Blank = default"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs font-bold text-steel-600">Mô tả ngắn (VI)</label>
                    <textarea
                      rows={2}
                      value={settings.heroSubtitleVi || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroSubtitleVi: e.target.value })
                      }
                      placeholder="Để trống = dùng mặc định"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-steel-600">Subtitle (EN)</label>
                    <textarea
                      rows={2}
                      value={settings.heroSubtitleEn || ""}
                      onChange={(e) =>
                        setSettings({ ...settings, heroSubtitleEn: e.target.value })
                      }
                      placeholder="Blank = default"
                      className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={handleResetSettings}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-steel-300 bg-white hover:bg-steel-50 text-steel-700 text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                Khôi phục mặc định
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold shadow-sm"
              >
                <Save className="w-4 h-4" />
                {saving ? "Đang lưu..." : "Lưu cài đặt"}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* PRODUCT EDITOR MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-steel-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveProduct}
            className="bg-white rounded-2xl max-w-3xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-steel-900">
                {editingProduct.id ? `Chỉnh sửa ${editingProduct.model}` : "Thêm sản phẩm mới"}
              </h2>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-steel-700 bg-steel-50 px-3 py-1.5 rounded-lg border border-steel-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.isActive !== false}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, isActive: e.target.checked })
                  }
                />
                Hiển thị trên web
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="text-xs font-bold text-steel-600">Mã Model *</label>
                <input
                  required
                  value={editingProduct.model || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, model: e.target.value })}
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Danh mục *</label>
                <select
                  value={editingProduct.category || "upright-inox"}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as CategorySlug,
                    })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name_vi}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Tên sản phẩm (VI) *</label>
                <input
                  required
                  value={editingProduct.name_vi || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name_vi: e.target.value })}
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Product Name (EN)</label>
                <input
                  value={editingProduct.name_en || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name_en: e.target.value })}
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Kích thước (DxRxC)</label>
                <input
                  value={editingProduct.dimensions || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, dimensions: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Dung tích (Lít)</label>
                <input
                  type="number"
                  value={editingProduct.capacityLiters || 0}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      capacityLiters: Number(e.target.value),
                    })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Dải nhiệt độ</label>
                <input
                  value={editingProduct.tempRange || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, tempRange: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Công suất tổng</label>
                <input
                  value={editingProduct.totalPower || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, totalPower: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Chế độ nhiệt</label>
                <select
                  value={editingProduct.tempMode || "chiller"}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, tempMode: e.target.value as TempMode })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                >
                  <option value="freezer">Tủ đông</option>
                  <option value="chiller">Tủ mát</option>
                  <option value="dual">Đông - Mát kết hợp</option>
                  <option value="specialty">Chuyên dụng</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Loại cánh / Kiểu lạnh</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <select
                    value={editingProduct.doorType || "inox"}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        doorType: e.target.value as DoorType,
                      })
                    }
                    className="border border-steel-300 rounded-lg px-2 py-2 text-xs"
                  >
                    <option value="inox">Cánh Inox</option>
                    <option value="glass-low-e">Kính Low-E</option>
                    <option value="sliding-glass">Kính lùa 2 mặt</option>
                  </select>
                  <select
                    value={editingProduct.coolingType || "fan"}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        coolingType: e.target.value as CoolingType,
                      })
                    }
                    className="border border-steel-300 rounded-lg px-2 py-2 text-xs"
                  >
                    <option value="fan">Quạt gió</option>
                    <option value="direct">Trực tiếp</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Ảnh đại diện sản phẩm"
                  value={editingProduct.image || ""}
                  folder="products"
                  onChange={(url) => setEditingProduct({ ...editingProduct, image: url })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-steel-600">Mô tả ngắn (VI)</label>
                <textarea
                  rows={2}
                  value={editingProduct.summary_vi || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, summary_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-steel-200">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-lg border border-steel-300 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-brand-500 text-white text-sm font-bold"
              >
                {saving ? "Đang lưu..." : "Lưu sản phẩm"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ARTICLE EDITOR MODAL */}
      {editingArticle && (
        <div className="fixed inset-0 z-50 bg-steel-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveArticle}
            className="bg-white rounded-2xl max-w-3xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-lg font-extrabold text-steel-900">
              {editingArticle.id ? "Chỉnh sửa bài viết SEO" : "Thêm bài viết SEO mới"}
            </h2>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-steel-600">Tiêu đề (VI) *</label>
                  <input
                    required
                    value={editingArticle.title_vi || ""}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, title_vi: e.target.value })
                    }
                    className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-steel-600">Title (EN)</label>
                  <input
                    value={editingArticle.title_en || ""}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, title_en: e.target.value })
                    }
                    className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Ảnh bìa bài viết"
                value={editingArticle.coverImage || ""}
                folder="articles"
                onChange={(url) => setEditingArticle({ ...editingArticle, coverImage: url })}
              />

              <div>
                <label className="text-xs font-bold text-steel-600">Tóm tắt SEO (VI)</label>
                <textarea
                  rows={2}
                  value={editingArticle.excerpt_vi || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, excerpt_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">
                  Nội dung bài viết (VI — hỗ trợ ### tiêu đề và - gạch đầu dòng)
                </label>
                <textarea
                  rows={6}
                  value={editingArticle.content_vi || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, content_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Article Content (EN)</label>
                <textarea
                  rows={4}
                  value={editingArticle.content_en || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, content_en: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-steel-200">
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="px-4 py-2 rounded-lg border border-steel-300 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-brand-500 text-white text-sm font-bold"
              >
                {saving ? "Đang lưu..." : "Lưu bài viết"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-steel-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveProject}
            className="bg-white rounded-2xl max-w-3xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-lg font-extrabold text-steel-900">
              {editingProject.id ? "Chỉnh sửa dự án tiêu biểu" : "Thêm dự án tiêu biểu mới"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="text-xs font-bold text-steel-600">Tiêu đề dự án (VI) *</label>
                <input
                  required
                  value={editingProject.title_vi || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Project Title (EN)</label>
                <input
                  value={editingProject.title_en || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title_en: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Nhóm khách hàng (VI)</label>
                <input
                  value={editingProject.clientType_vi || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, clientType_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Client Type (EN)</label>
                <input
                  value={editingProject.clientType_en || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, clientType_en: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Khu vực (VI)</label>
                <input
                  value={editingProject.location_vi || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, location_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-steel-600">Location (EN)</label>
                  <input
                    value={editingProject.location_en || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location_en: e.target.value })
                    }
                    className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-steel-600">Năm</label>
                  <input
                    value={editingProject.year || "2026"}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, year: e.target.value })
                    }
                    className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 spec-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Ảnh công trình thực tế"
                  value={editingProject.image || ""}
                  folder="projects"
                  onChange={(url) => setEditingProject({ ...editingProject, image: url })}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-steel-600">Mô tả ngắn (VI)</label>
                <textarea
                  rows={2}
                  value={editingProject.summary_vi || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, summary_vi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">Summary (EN)</label>
                <textarea
                  rows={2}
                  value={editingProject.summary_en || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, summary_en: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">
                  Thiết bị lắp đặt (VI — mỗi dòng 1 mục)
                </label>
                <textarea
                  rows={3}
                  value={editingProject.equipmentTextVi || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, equipmentTextVi: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-steel-600">
                  Equipment List (EN — 1 line per item)
                </label>
                <textarea
                  rows={3}
                  value={editingProject.equipmentTextEn || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, equipmentTextEn: e.target.value })
                  }
                  className="w-full border border-steel-300 rounded-lg px-3 py-2 mt-1 text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-steel-200">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 rounded-lg border border-steel-300 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-brand-500 text-white text-sm font-bold"
              >
                {saving ? "Đang lưu..." : "Lưu dự án"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
