import type { SiteSettings } from "@/types";

export const BRAND = {
  domain: "nhatphatcooling.com",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://dienlanhnhatphat.vercel.app"),
  shortName: "Nhật Phát",
  companyNameVi: "CÔNG TY TNHH THƯƠNG MẠI VÀ SẢN XUẤT NHẬT PHÁT",
  companyNameEn: "NHAT PHAT TRADING & MANUFACTURING CO., LTD",
  taxCode: "0109657347",
  hotlineRaw: "+84936538989",
  hotlineDisplay: "0936 538 989",
  hotlineIntl: "+84 936 538 989",
  zaloUrl: "https://zalo.me/0936538989",
  email: "cskh@nhatphatcooling.com",
  sloganVi: "Uy tín • Chất lượng • Đổi mới • Đồng hành",
  sloganEn: "Integrity • Quality • Innovation • Partnership",
  factoryAddressVi: "Sân Bóng Phượng Cách, Quốc Oai, Hà Nội",
  factoryAddressEn: "Phuong Cach Stadium, Quoc Oai, Hanoi, Vietnam",
  workingHoursVi: "Thứ 2 – Thứ 7: 08:00 – 17:30",
  workingHoursEn: "Mon – Sat: 08:00 – 17:30 (GMT+7)",
  logoPath: "/images/brand/logo.jpg",
  letterheadPath: "/images/brand/logo.jpg",
  colors: {
    primary: "#015581",
    secondary: "#213242",
    darkSteel: "#0D1B26",
    iceAccent: "#0EA5E9",
  },
  policies: {
    vi: {
      support: [
        "Đội ngũ kỹ sư nhà máy hỗ trợ tư vấn công suất lạnh, kích thước lắp đặt và giải pháp gia công OEM phù hợp mặt bằng.",
        "Hỗ trợ vận chuyển và lắp đặt tận nơi trên toàn quốc từ kho xưởng nhà máy tại Hà Nội.",
      ],
      warranty: [
        "Hỗ trợ đổi mới sản phẩm trong vòng 30 ngày đối với lỗi kỹ thuật từ nhà sản xuất.",
        "Bảo hành chính hãng toàn bộ thiết bị: 24 tháng.",
        "Bảo hành máy nén & ống đồng dàn lạnh: 36 tháng (3 năm).",
        "Bảo trì trọn đời trực tiếp từ kho xưởng nhà máy tại Quốc Oai – Hà Nội cùng mạng lưới kỹ thuật hỗ trợ trên toàn quốc.",
      ],
    },
    en: {
      support: [
        "Factory engineers advise on cooling capacity, footprint sizing, and custom OEM specifications tailored to your site.",
        "Nationwide technical commissioning and delivery coordination directly from our Hanoi manufacturing facility.",
      ],
      warranty: [
        "30-day technical replacement for verified manufacturing defects.",
        "Full unit manufacturer warranty: 24 months.",
        "Compressor & copper evaporator coil warranty: 36 months (3 years).",
        "Lifetime technical maintenance directly from our Hanoi factory & spare parts center with nationwide Vietnam technical support.",
      ],
    },
  },
} as const;

export function normalizePhoneToRaw(display: string): { raw: string; intl: string } {
  const digits = display.replace(/\D/g, "");
  if (!digits) {
    return { raw: BRAND.hotlineRaw, intl: BRAND.hotlineIntl };
  }
  const intlBody = digits.startsWith("84")
    ? digits
    : digits.startsWith("0")
    ? `84${digits.slice(1)}`
    : `84${digits}`;
  const raw = `+${intlBody}`;
  const localTrimmed = intlBody.slice(2);
  const grouped =
    localTrimmed.length === 9
      ? `${localTrimmed.slice(0, 3)} ${localTrimmed.slice(3, 6)} ${localTrimmed.slice(6)}`
      : localTrimmed;
  return { raw, intl: `+84 ${grouped}` };
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  hotlineDisplay: BRAND.hotlineDisplay,
  hotlineRaw: BRAND.hotlineRaw,
  hotlineIntl: BRAND.hotlineIntl,
  zaloUrl: BRAND.zaloUrl,
  email: BRAND.email,
  factoryAddressVi: BRAND.factoryAddressVi,
  factoryAddressEn: BRAND.factoryAddressEn,
  workingHoursVi: BRAND.workingHoursVi,
  workingHoursEn: BRAND.workingHoursEn,
  heroBannerImage: "",
  heroTitleVi: "",
  heroTitleHighlightVi: "",
  heroSubtitleVi: "",
  heroTitleEn: "",
  heroTitleHighlightEn: "",
  heroSubtitleEn: "",
};
