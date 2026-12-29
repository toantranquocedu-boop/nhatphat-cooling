import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings, listProducts } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IS_TET_THEME } from "@/config/theme";
import { TetBanner } from "@/components/TetDecor";

export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const [settings, activeProducts] = await Promise.all([getSiteSettings(), listProducts()]);

  return (
    <>
      {IS_TET_THEME && <TetBanner locale={locale} />}
      <Header locale={locale} dict={dict} settings={settings} productCount={activeProducts.length} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} settings={settings} />
    </>
  );
}
