import React from "react";
import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { BRAND } from "@/config/brand";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/store";
import { ContactForm } from "@/components/ContactForm";
import type { Locale } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const settings = await getSiteSettings();
  return locale === "en"
    ? {
        title: "Contact Factory & Sales",
        description: `Contact Nhat Phat at ${settings.factoryAddressEn}. Hotline/Zalo: ${settings.hotlineIntl}.`,
      }
    : {
        title: "Liên Hệ Nhà Máy Nhật Phát",
        description: `Liên hệ Công ty TNHH TM & SX Nhật Phát — ${settings.factoryAddressVi}. Hotline/Zalo: ${settings.hotlineDisplay}.`,
      };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ model?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { model } = await searchParams;
  const locale: Locale = rawLocale === "en" ? "en" : "vi";
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();

  return (
    <div>
      <section className="relative bg-frost-sapphire text-white py-14 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-snowflake-mesh pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-200">
            DIRECT FACTORY CONTACT
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">{dict.contactPage.title}</h1>
          <p className="text-sky-50/90 mt-2 max-w-2xl text-sm sm:text-base">
            {dict.contactPage.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Corporate & Factory Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-steel-200 p-6 shadow-sm space-y-5">
            <div className="rounded-xl border border-steel-100 bg-surface-subtle p-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <img
                src={BRAND.logoPath}
                alt="Nhật Phát"
                className="h-10 w-auto object-contain object-left shrink-0"
              />
              <p className="text-xs font-extrabold text-brand-700 leading-snug">
                {locale === "en" ? BRAND.companyNameEn : BRAND.companyNameVi}
              </p>
            </div>
            <h2 className="font-extrabold text-steel-900 text-lg">
              {dict.contactPage.companyInfoTitle}
            </h2>

            <ul className="space-y-3.5 text-sm text-steel-700">
              <li className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-steel-400 block">
                    {dict.contactPage.taxCodeLabel}
                  </span>
                  <strong className="spec-mono text-steel-900">{BRAND.taxCode}</strong>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-steel-400 block">
                    {dict.contactPage.factoryLabel}
                  </span>
                  <strong>{locale === "en" ? settings.factoryAddressEn : settings.factoryAddressVi}</strong>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-steel-400 block">
                    {dict.contactPage.hotlineLabel}
                  </span>
                  <a
                    href={`tel:${settings.hotlineRaw}`}
                    className="font-extrabold text-brand-600 text-base tabular-nums hover:underline"
                  >
                    {settings.hotlineDisplay} ({settings.hotlineIntl})
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-steel-400 block">
                    {dict.contactPage.emailLabel}
                  </span>
                  <a href={`mailto:${settings.email}`} className="font-semibold hover:text-brand-600">
                    {settings.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-steel-400 block">
                    {dict.contactPage.hoursLabel}
                  </span>
                  <span>{locale === "en" ? settings.workingHoursEn : settings.workingHoursVi}</span>
                </div>
              </li>
            </ul>

            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-lg transition"
            >
              <MessageCircle className="w-5 h-5" />
              {dict.contactPage.zaloCta}
            </a>
          </div>
        </div>

        {/* Right: Quick Contact Form + Factory Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-steel-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-steel-900">
              {dict.contactPage.formTitle}
            </h2>
            <p className="text-sm text-steel-600 mt-1 mb-6">{dict.contactPage.formSubtitle}</p>
            <ContactForm locale={locale} dict={dict} initialModel={model} />
          </div>

          <div className="bg-white rounded-2xl border border-steel-200 overflow-hidden shadow-sm h-72">
            <iframe
              title="Bản đồ Nhà máy Nhật Phát"
              src="https://www.google.com/maps?q=San+Bong+Phuong+Cach+Quoc+Oai+Ha+Noi&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
