import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/config/brand";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: "Điện Lạnh Nhật Phát | Thiết Bị Lạnh Công Nghiệp & Gia Công OEM",
    template: "%s | Điện Lạnh Nhật Phát",
  },
  description:
    "Công ty TNHH TM & SX Điện Lạnh Nhật Phát — Nhà máy sản xuất, gia công OEM và phân phối tủ đông inox, tủ mát inox, bàn lạnh, bàn salad và tủ lạnh customize toàn quốc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
