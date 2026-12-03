export type Locale = "vi" | "en";

export type CategorySlug =
  | "counter-inox"
  | "beer-cabinet"
  | "counter-glass"
  | "saladette"
  | "upright-inox"
  | "customize";

export interface ProductAccessory {
  name_vi: string;
  name_en: string;
  qty: number;
}

export type TempMode = "freezer" | "chiller" | "dual" | "specialty";
export type DoorType = "inox" | "glass-low-e" | "sliding-glass";
export type CoolingType = "fan" | "direct";

export interface Product {
  id: string;
  slug: string;
  model: string;
  category: CategorySlug;
  name_vi: string;
  name_en: string;
  summary_vi: string;
  summary_en: string;
  image: string;
  gallery?: string[];
  featured: boolean;

  // Structured engineering specs (for filters & technical spec table)
  dimensions: string; // e.g., "700x865x2060mm"
  capacityLiters: number; // e.g., 600
  weightKg: string; // e.g., "112 kg"
  tempRange: string; // e.g., "-20°C ~ 0°C"
  tempMode: TempMode;
  totalPower: string; // e.g., "600W"
  compressor: string; // e.g., "Donper 433W"
  refrigerantVoltage: string; // e.g., "R290 | 220V/50Hz"
  materialAndCoil_vi: string;
  materialAndCoil_en: string;
  doorType: DoorType;
  doorCount: number; // 1, 2, 3, 4, 6
  coolingType: CoolingType;
  coolDownTime_vi: string;
  coolDownTime_en: string;

  // Detailed bullet points
  designHighlights_vi: string[];
  designHighlights_en: string[];
  operationFeatures_vi: string[];
  operationFeatures_en: string[];

  // Optional category-specific overrides & accessories (e.g. Draft Beer Coolers)
  capacityDisplay_vi?: string;
  capacityDisplay_en?: string;
  doorConfigDisplay_vi?: string;
  doorConfigDisplay_en?: string;
  accessories?: ProductAccessory[];
  operationGuide_vi?: string[];
  operationGuide_en?: string[];
  warrantyNote_vi?: string[];
  warrantyNote_en?: string[];
  isActive?: boolean;
  createdAt: string;
}

export interface SiteSettings {
  hotlineDisplay: string;
  hotlineRaw: string;
  hotlineIntl: string;
  zaloUrl: string;
  email: string;
  factoryAddressVi: string;
  factoryAddressEn: string;
  workingHoursVi: string;
  workingHoursEn: string;
  heroBannerImage: string;
  heroTitleVi?: string;
  heroTitleHighlightVi?: string;
  heroSubtitleVi?: string;
  heroTitleEn?: string;
  heroTitleHighlightEn?: string;
  heroSubtitleEn?: string;
  updatedAt?: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name_vi: string;
  name_en: string;
  shortDesc_vi: string;
  shortDesc_en: string;
  image: string;
  tempBadge: string;
}

export interface Article {
  id: string;
  slug: string;
  category_vi: string;
  category_en: string;
  title_vi: string;
  title_en: string;
  excerpt_vi: string;
  excerpt_en: string;
  content_vi: string;
  content_en: string;
  coverImage: string;
  publishedAt: string;
  readTimeMinutes: number;
  featured: boolean;
}

export interface ProjectCase {
  id: string;
  slug: string;
  title_vi: string;
  title_en: string;
  clientType_vi: string;
  clientType_en: string;
  location_vi: string;
  location_en: string;
  summary_vi: string;
  summary_en: string;
  equipmentList_vi: string[];
  equipmentList_en: string[];
  image: string;
  year: string;
}

export type LeadStatus = "new" | "contacted" | "consulting" | "closed";

export type OemInquiryType = "oem-custom" | "dealer" | "project" | "general";

export interface OemInquiry {
  id: string;
  code: string;
  inquiryType: OemInquiryType;
  customerName: string;
  phone: string;
  email: string;
  company: string;
  province: string;
  estimatedVolume: string;
  specNotes: string;
  attachmentRef?: string;
  locale: Locale;
  status: LeadStatus;
  createdAt: string;
}
