import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, Factory, Handshake, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";
import { getDictionary } from "@/i18n/dictionaries";
import { OemInquiryForm } from "@/components/OemInquiryForm";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Factory, OEM Manufacturing & Nationwide Dealer Program",
        description:
          "Partner directly with Nhat Phat Refrigeration Factory in Hanoi for OEM stainless steel freezers, custom dimensions, and authorized distributor margins.",
      }
    : {
        title: "Nhà Máy Sản Xuất, Gia Công OEM & Tuyển Đại Lý Toàn Quốc",
        description:
          "Nhà máy Nhật Phát tại Sân Bóng Phượng Cách, Quốc Oai, Hà Nội nhận gia công OEM, thiết kế tủ lạnh customize và tuyển đại lý phân phối toàn quốc.",
      };
}

export default async function OemFactoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);

  return (
    <div>
      {/* Luminous Sapphire Frost Factory Hero */}
      <section className="relative bg-frost-sapphire text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-100 bg-white/15 border border-sky-200/30 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
            <Factory className="w-3.5 h-3.5" />
            {dict.oemPage.kicker}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4 leading-tight">
            {dict.oemPage.title}
          </h1>
          <p className="text-sky-50/90 mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
            {dict.oemPage.subtitle}
          </p>
        </div>
      </section>

      {/* Factory Capabilities Grid */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900 mb-8">
            {dict.oemPage.capTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {dict.oemPage.capCards.map((c, idx) => (
              <div
                key={idx}
                className="bg-steel-50 rounded-xl border border-steel-200 p-5 space-y-2.5"
              >
                <span className="inline-block spec-mono text-xs font-bold text-brand-600 bg-brand-50 border border-brand-200 px-2.5 py-1 rounded">
                  {c.metric}
                </span>
                <h3 className="font-bold text-steel-900 text-base">{c.title}</h3>
                <p className="text-sm text-steel-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step OEM Process */}
      <section className="py-16 bg-steel-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-10">{dict.oemPage.processTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {dict.oemPage.processSteps.map((s) => (
              <div
                key={s.step}
                className="bg-steel-900 border border-white/10 rounded-xl p-5 space-y-3"
              >
                <span className="spec-mono text-2xl font-extrabold text-ice-400">{s.step}</span>
                <h3 className="font-bold text-white text-sm">{s.title}</h3>
                <p className="text-xs text-steel-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nationwide Dealer Policy */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-600">
              <Handshake className="w-4 h-4" />
              {locale === "en" ? "AUTHORIZED DISTRIBUTOR NETWORK" : "HỆ THỐNG ĐẠI LÝ TOÀN QUỐC"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900">
              {dict.oemPage.dealerTitle}
            </h2>
            <ul className="space-y-3">
              {dict.oemPage.dealerBenefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-steel-700">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-steel-50 border border-steel-200 rounded-2xl p-6 space-y-4">
              <div className="rounded-xl border border-steel-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <img
                  src={BRAND.logoPath}
                  alt="Nhật Phát"
                  className="h-10 w-auto object-contain object-left shrink-0"
                />
                <p className="text-xs font-extrabold text-brand-700 leading-snug">
                  {locale === "en" ? BRAND.companyNameEn : BRAND.companyNameVi}
                </p>
              </div>
              <div className="flex items-start gap-3 text-xs text-steel-600">
                <ShieldCheck className="w-5 h-5 text-brand-500 shrink-0" />
                <p>
                  {locale === "en"
                    ? "All OEM & dealer shipments carry official factory VAT invoices, 24-month unit warranty, 36-month compressor warranty, and 30-day 1-for-1 defect replacement."
                    : "Toàn bộ đơn hàng OEM & Đại lý đi kèm hóa đơn VAT đầy đủ, phiếu bảo hành 24 tháng thiết bị, 36 tháng máy nén và chính sách 1 đổi 1 trong 30 ngày."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Categorized OEM / Dealer / Project Form */}
      <section id="oem-form" className="py-16 bg-surface-canvas">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900">
              {dict.oemPage.formSectionTitle}
            </h2>
            <p className="text-steel-600 mt-2 text-sm sm:text-base">
              {dict.oemPage.formSectionSubtitle}
            </p>
          </div>
          <OemInquiryForm locale={locale} dict={dict} />
        </div>
      </section>
    </div>
  );
}
