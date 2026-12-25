import type { ActiveLocaleCode, PublicDictionary } from "@/types/i18n";
import { enDictionary } from "./dictionaries/en";
import { hiDictionary } from "./dictionaries/hi";

const DICTIONARIES: Record<ActiveLocaleCode, PublicDictionary> = {
  en: enDictionary,
  hi: hiDictionary,
};

export function getDictionary(locale: ActiveLocaleCode): PublicDictionary {
  return DICTIONARIES[locale] ?? enDictionary;
}

export function formatMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template
  );
}

/**
 * Formats an ISO timestamp for the active locale without inventing fallback dates.
 * Returns null if missing or invalid.
 */
export function formatDisplayDate(
  isoString: string | null | undefined,
  locale: ActiveLocaleCode,
  includeTime = false
): string | null {
  if (!isoString) return null;
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return null;

  const intlLocale = locale === "hi" ? "hi-IN" : "en-IN";
  return new Intl.DateTimeFormat(intlLocale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(parsed);
}

/**
 * Formats an INR currency value cleanly using Indian numbering and tabular numerals.
 */
export function formatInrAmount(
  amount: number | null | undefined,
  locale: ActiveLocaleCode
): string | null {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return null;
  }
  const intlLocale = locale === "hi" ? "hi-IN" : "en-IN";
  return new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

