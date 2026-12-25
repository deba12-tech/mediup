import type {
  ActiveLocaleCode,
  LocaleCode,
  LocaleDefinition,
} from "@/types/i18n";

export const DEFAULT_LOCALE: ActiveLocaleCode = "en";
export const LOCALE_STORAGE_KEY = "citycare-locale";

/**
 * Complete locale registry covering English, all 22 languages in the
 * Eighth Schedule of the Indian Constitution, and regional Bhojpuri.
 *
 * Only locales with complete bundled dictionaries are marked `enabled: true`.
 * Translation review status is tracked explicitly so unreviewed translations
 * are never presented as verified.
 *
 * Note: Multilingual support is a product accessibility feature.
 */
export const LOCALE_REGISTRY: LocaleDefinition[] = [
  {
    code: "en",
    englishName: "English",
    nativeName: "English",
    dir: "ltr",
    script: "Latin",
    eighthSchedule: false,
    enabled: true,
    reviewStatus: "verified",
  },
  {
    code: "hi",
    englishName: "Hindi",
    nativeName: "हिन्दी",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: true,
    reviewStatus: "needs_human_review",
  },
  {
    code: "as",
    englishName: "Assamese",
    nativeName: "অসমীয়া",
    dir: "ltr",
    script: "Bengali-Assamese",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "bn",
    englishName: "Bengali",
    nativeName: "বাংলা",
    dir: "ltr",
    script: "Bengali",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "brx",
    englishName: "Bodo",
    nativeName: "बड़ो",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "doi",
    englishName: "Dogri",
    nativeName: "डोगरी",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "gu",
    englishName: "Gujarati",
    nativeName: "ગુજરાતી",
    dir: "ltr",
    script: "Gujarati",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "kn",
    englishName: "Kannada",
    nativeName: "ಕನ್ನಡ",
    dir: "ltr",
    script: "Kannada",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "ks",
    englishName: "Kashmiri",
    nativeName: "کٲشُر",
    dir: "rtl",
    script: "Perso-Arabic",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "kok",
    englishName: "Konkani",
    nativeName: "कोंकणी",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "mai",
    englishName: "Maithili",
    nativeName: "मैथिली",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "ml",
    englishName: "Malayalam",
    nativeName: "മലയാളം",
    dir: "ltr",
    script: "Malayalam",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "mni",
    englishName: "Manipuri",
    nativeName: "মৈতৈলোন্",
    dir: "ltr",
    script: "Bengali",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "mr",
    englishName: "Marathi",
    nativeName: "मराठी",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "ne",
    englishName: "Nepali",
    nativeName: "नेपाली",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "or",
    englishName: "Odia",
    nativeName: "ଓଡ଼ିଆ",
    dir: "ltr",
    script: "Odia",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "pa",
    englishName: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    dir: "ltr",
    script: "Gurmukhi",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "sa",
    englishName: "Sanskrit",
    nativeName: "संस्कृतम्",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "sat",
    englishName: "Santali",
    nativeName: "ᱥᱟᱱᱛᱟᱲᱤ",
    dir: "ltr",
    script: "Ol Chiki",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "sd",
    englishName: "Sindhi",
    nativeName: "سنڌي",
    dir: "rtl",
    script: "Arabic",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "ta",
    englishName: "Tamil",
    nativeName: "தமிழ்",
    dir: "ltr",
    script: "Tamil",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "te",
    englishName: "Telugu",
    nativeName: "తెలుగు",
    dir: "ltr",
    script: "Telugu",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "ur",
    englishName: "Urdu",
    nativeName: "اردو",
    dir: "rtl",
    script: "Perso-Arabic",
    eighthSchedule: true,
    enabled: false,
    reviewStatus: "pending",
  },
  {
    code: "bho",
    englishName: "Bhojpuri",
    nativeName: "भोजपुरी",
    dir: "ltr",
    script: "Devanagari",
    eighthSchedule: false,
    enabled: false,
    reviewStatus: "pending",
  },
];

export const ACTIVE_LOCALES: LocaleDefinition[] = LOCALE_REGISTRY.filter(
  (entry) => entry.enabled
);

export function isActiveLocale(value: string | null | undefined): value is ActiveLocaleCode {
  return value === "en" || value === "hi";
}

export function getLocaleDefinition(code: LocaleCode): LocaleDefinition {
  return (
    LOCALE_REGISTRY.find((entry) => entry.code === code) ?? LOCALE_REGISTRY[0]
  );
}

