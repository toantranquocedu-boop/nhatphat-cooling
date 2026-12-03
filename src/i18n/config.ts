import type { Locale } from "@/types";

export const LOCALES: Locale[] = ["vi", "en"];
export const DEFAULT_LOCALE: Locale = "vi";

export function isValidLocale(val: string): val is Locale {
  return LOCALES.includes(val as Locale);
}
