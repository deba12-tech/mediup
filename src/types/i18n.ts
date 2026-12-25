export type TextDirection = "ltr" | "rtl";

export type TranslationReviewStatus =
  | "verified"
  | "needs_human_review"
  | "pending";

/**
 * Locale codes covering English, all 22 languages in the Eighth Schedule
 * of the Indian Constitution, and regional Bhojpuri for extensibility.
 */
export type LocaleCode =
  | "en"
  | "hi"
  | "as"
  | "bn"
  | "brx"
  | "doi"
  | "gu"
  | "kn"
  | "ks"
  | "kok"
  | "mai"
  | "ml"
  | "mni"
  | "mr"
  | "ne"
  | "or"
  | "pa"
  | "sa"
  | "sat"
  | "sd"
  | "ta"
  | "te"
  | "ur"
  | "bho";

export type ActiveLocaleCode = "en" | "hi";

export interface LocaleDefinition {
  code: LocaleCode;
  englishName: string;
  nativeName: string;
  dir: TextDirection;
  script: string;
  eighthSchedule: boolean;
  /** Whether a complete dictionary is currently bundled and selectable. */
  enabled: boolean;
  /** Honest tracking of translation verification status. */
  reviewStatus: TranslationReviewStatus;
}

export interface PublicDictionary {
  meta: {
    locale: ActiveLocaleCode;
    reviewNotice?: string;
  };
  common: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    staffPortal: string;
    language: string;
    selectLanguage: string;
    draftTranslationLabel: string;
    viewAll: string;
    copyUrl: string;
    copied: string;
    copyFailed: string;
    printPage: string;
    notProvided: string;
    notAvailable: string;
    unverifiedNoticeTitle: string;
    lastUpdated: string;
    publicAccessNote: string;
    dismissNotification: string;
  };
  nav: {
    primaryAria: string;
    mobileAria: string;
    home: string;
    stock: string;
    licence: string;
    pharmacist: string;
    contact: string;
  };
  footer: {
    description: string;
    disclosureHeading: string;
    staffHeading: string;
    lastStockUpdate: string;
    noUpdateRecorded: string;
    accessibilityNote: string;
    demoIdentityNote: string;
    copyright: string;
  };
  home: {
    headline: string;
    supportingText: string;
    stockAction: string;
    pharmacyAction: string;
    imageAlt: string;
    imageDisclosure: string;
    licensedPremises: string;
    listedCount: string;
    locationLabel: string;
    locationDescription: string;
    mapAction: string;
    appointedBadge: string;
    attachedDocument: string;
    pageOf: string;
    pausedTitle: string;
    pausedBody: string;
    returnToHome: string;
    passwordLabel: string;
    showPassword: string;
    hidePassword: string;
    searchCategory: string;
    allCategories: string;
  };
  errors: {
    title: string;
    description: string;
    reference: string;
    tryAgain: string;
    backHome: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundDescription: string;
    returnHome: string;
  };
  states: {
    notConfiguredTitle: string;
    notConfiguredBody: string;
    unavailableTitle: string;
    unavailableBody: string;
    missingComplianceWarning: string;
  };
  pharmacy: {
    sectionLabel: string;
    heading: string;
    firmName: string;
    pharmacyType: string;
    retailType: string;
    hospitalType: string;
    premisesAddress: string;
    noAddressRecorded: string;
    firmNotConfigured: string;
    latestStockDate: string;
    noStockDate: string;
  };
  licence: {
    pageTitle: string;
    pageDescription: string;
    sectionHeading: string;
    viewDetails: string;
    licenceNumber: string;
    licenceType: string;
    holderName: string;
    issuingAuthority: string;
    validity: string;
    validFrom: string;
    validUntil: string;
    status: string;
    statusActive: string;
    statusExpired: string;
    statusSuspended: string;
    statusUnspecified: string;
    emptyTitle: string;
    emptyBody: string;
  };
  pharmacist: {
    pageTitle: string;
    pageDescription: string;
    sectionHeading: string;
    viewDetails: string;
    fullName: string;
    designationInCharge: string;
    registrationNumber: string;
    councilName: string;
    qualification: string;
    appointedDate: string;
    photoLabel: string;
    photoMissing: string;
    emptyTitle: string;
    emptyBody: string;
  };
  stock: {
    pageTitle: string;
    pageDescription: string;
    sectionHeading: string;
    summaryTitle: string;
    viewFullRegister: string;
    viewAllMedicines: string;
    previousPage: string;
    nextPage: string;
    weeklyNotice: string;
    hospitalPricingHeading: string;
    hospitalPricingNotice: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterLabel: string;
    filterAll: string;
    clearFilters: string;
    resultCount: string;
    tableCaption: string;
    colMedicine: string;
    colBrand: string;
    colGeneric: string;
    colManufacturer: string;
    colAvailability: string;
    colUpdated: string;
    colPtr: string;
    colPtc: string;
    colMrp: string;
    statusInStock: string;
    statusLimited: string;
    statusOutOfStock: string;
    statusUnspecified: string;
    emptyTitle: string;
    emptyBody: string;
    noMatchesTitle: string;
    noMatchesBody: string;
    noOnlineOrderingNote: string;
    recordsCount: string;
  };
  contact: {
    pageTitle: string;
    pageDescription: string;
    sectionHeading: string;
    viewDetails: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    emptyTitle: string;
    emptyBody: string;
    qrHeading: string;
    qrDescription: string;
    qrUrlLabel: string;
    qrAlt: string;
    qrUnavailable: string;
    printStandee: string;
    downloadStandee: string;
    preparingPng: string;
    scanHeadline: string;
    illustrativeNote: string;
    qrStandeeNote: string;
  };
  overview: {
    pageTitle: string;
    pageDescription: string;
    summaryLabel: string;
    disclosureBanner: string;
    quickJumpLabel: string;
    identifierHint: string;
    stockPreviewEmpty: string;
    stockPreviewNote: string;
    disclosureNote: string;
  };
  languageModalNote: {
    heading: string;
    body: string;
  };
}

