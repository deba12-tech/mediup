import type { PublicDictionary } from "@/types/i18n";

/**
 * Hindi (हिन्दी) dictionary for all public disclosure routes.
 * Review status: needs_human_review (awaiting review by a native Hindi
 * speaker familiar with Uttar Pradesh pharmacy terminology).
 *
 * Official identifiers (licence numbers, registration numbers, names,
 * addresses, medicine salts/brands) are never altered or translated.
 */
export const hiDictionary: PublicDictionary = {
  meta: {
    locale: "hi",
  },
  common: {
    skipToContent: "मुख्य सामग्री पर जाएँ",
    openMenu: "नेविगेशन मेनू खोलें",
    closeMenu: "नेविगेशन मेनू बंद करें",
    staffPortal: "स्टाफ पोर्टल",
    language: "भाषा",
    selectLanguage: "प्रदर्शन भाषा चुनें",
    draftTranslationLabel: "समीक्षाधीन",
    viewAll: "विवरण देखें",
    copyUrl: "लिंक कॉपी करें",
    copied: "लिंक कॉपी हो गया",
    copyFailed: "लिंक कॉपी नहीं हो सका",
    printPage: "प्रिंट करें",
    notProvided: "दर्ज नहीं",
    notAvailable: "उपलब्ध नहीं",
    unverifiedNoticeTitle: "अनुवाद समीक्षा सूचना",
    lastUpdated: "अंतिम अद्यतन",
    publicAccessNote: "सार्वजनिक रूप से उपलब्ध — लॉगिन आवश्यक नहीं।",
    dismissNotification: "सूचना हटाएँ",
  },
  nav: {
    primaryAria: "मुख्य प्रकटीकरण नेविगेशन",
    mobileAria: "मोबाइल नेविगेशन",
    home: "मुख्य पृष्ठ",
    stock: "दवा स्टॉक",
    licence: "ड्रग लाइसेंस",
    pharmacist: "पंजीकृत फार्मासिस्ट",
    contact: "संपर्क / पता",
  },
  footer: {
    description:
      "सार्वजनिक फ़ार्मेसी प्रकटीकरण वेबसाइट जहाँ ड्रग लाइसेंस विवरण, पंजीकृत फार्मासिस्ट जानकारी, दवा स्टॉक अद्यतन और लाइसेंस प्राप्त परिसर का पता सीधे देखा जा सकता है।",
    disclosureHeading: "सार्वजनिक प्रकटीकरण",
    staffHeading: "प्रशासन",
    lastStockUpdate: "नवीनतम स्टॉक अद्यतन",
    noUpdateRecorded: "अभी कोई स्टॉक अद्यतन दर्ज नहीं है",
    accessibilityNote:
      "बहुभाषी इंटरफ़ेस आगंतुकों की सुविधा के लिए प्रदान किया गया है। आधिकारिक पहचान संख्या, नाम, लाइसेंस संख्या और पते यथावत दिखाए जाते हैं।",
    demoIdentityNote: "यहाँ कुछ अभिलेख उदाहरण के लिए हैं। प्रमाणपत्र जारी करने वाले प्राधिकरण से विवरण की पुष्टि करें।",
    copyright: "सर्वाधिकार सुरक्षित।",
  },
  home: {
    headline: "अपनी फ़ार्मेसी जानें। दवाओं की उपलब्धता देखें।",
    supportingText: "फ़ार्मेसी की जानकारी, पंजीकृत फार्मासिस्ट का विवरण और उपलब्ध दवाएँ देखें।",
    stockAction: "दवा स्टॉक देखें",
    pharmacyAction: "फ़ार्मेसी की जानकारी",
    imageAlt: "फ़ार्मेसी का प्रतिनिधि दृश्य; यह सिटीकेयर परिसर की तस्वीर नहीं है।",
    imageDisclosure: "प्रतिनिधि तस्वीर · सिटीकेयर परिसर नहीं",
    licensedPremises: "लाइसेंस प्राप्त परिसर",
    listedCount: "सूचीबद्ध",
    locationLabel: "स्थान",
    locationDescription: "यह अनुमानित स्थान है। रास्ते की पुष्टि के लिए फ़ार्मेसी से संपर्क करें।",
    mapAction: "मानचित्र खोलें",
    appointedBadge: "नियुक्त फार्मासिस्ट",
    attachedDocument: "संलग्न दस्तावेज़",
    pageOf: "पृष्ठ {page} / {total}",
    pausedTitle: "सार्वजनिक जानकारी अभी उपलब्ध नहीं है",
    pausedBody: "वर्तमान जानकारी के लिए फ़ार्मेसी से संपर्क करें।",
    returnToHome: "मुख्य पृष्ठ पर लौटें",
    passwordLabel: "पासवर्ड",
    showPassword: "पासवर्ड दिखाएँ",
    hidePassword: "पासवर्ड छिपाएँ",
    searchCategory: "श्रेणी",
    allCategories: "सभी श्रेणियाँ",
  },
  errors: {
    title: "कुछ समस्या हुई",
    description: "यह पृष्ठ लोड नहीं हो सका। फिर से प्रयास करें या मुख्य पृष्ठ पर लौटें।",
    reference: "संदर्भ",
    tryAgain: "फिर से प्रयास करें",
    backHome: "मुख्य पृष्ठ पर लौटें",
    notFoundEyebrow: "404 — पृष्ठ नहीं मिला",
    notFoundTitle: "यह पृष्ठ नहीं मिला",
    notFoundDescription: "संभव है कि यह पृष्ठ स्थानांतरित हो गया हो या अब उपलब्ध न हो।",
    returnHome: "मुख्य पृष्ठ पर लौटें",
  },
  states: {
    notConfiguredTitle: "डेटा स्रोत कॉन्फ़िगर नहीं है",
    notConfiguredBody:
      "यह इंस्टॉलेशन अभी लाइव फ़ार्मेसी डेटाबेस से जुड़ा नहीं है। काल्पनिक जानकारी दिखाने के बजाय आवश्यक प्रकटीकरण फ़ील्ड रिक्त रखे गए हैं।",
    unavailableTitle: "जानकारी वर्तमान में उपलब्ध नहीं है",
    unavailableBody:
      "फ़ार्मेसी अभिलेख अभी प्राप्त नहीं किए जा सके। कृपया बाद में प्रयास करें या फ़ार्मेसी काउंटर पर पूछताछ करें।",
    missingComplianceWarning:
      "इस दृश्य में आवश्यक सार्वजनिक प्रकटीकरण अभिलेख उपलब्ध नहीं हैं। डेटा कॉन्फ़िगर न होने या अधूरा होने पर अनुपालन का कोई दावा नहीं किया जाता है।",
  },
  pharmacy: {
    sectionLabel: "फ़ार्मेसी पहचान",
    heading: "लाइसेंस प्राप्त फ़ार्मेसी जानकारी",
    firmName: "फ़ार्मेसी / फर्म का नाम",
    pharmacyType: "फ़ार्मेसी का प्रकार",
    retailType: "खुदरा फ़ार्मेसी",
    hospitalType: "अस्पताल / इन-पेशेंट फ़ार्मेसी",
    premisesAddress: "लाइसेंस प्राप्त परिसर का पता",
    noAddressRecorded: "परिसर का पता अभी दर्ज नहीं है",
    firmNotConfigured: "कॉन्फ़िगर नहीं",
    latestStockDate: "नवीनतम स्टॉक अद्यतन",
    noStockDate: "कोई स्टॉक अद्यतन तिथि दर्ज नहीं है",
  },
  licence: {
    pageTitle: "ड्रग लाइसेंस विवरण",
    pageDescription:
      "सार्वजनिक निरीक्षण के लिए प्रकाशित आधिकारिक ड्रग लाइसेंस संख्या, लाइसेंस धारक का नाम और लाइसेंस प्राप्त परिसर का विवरण।",
    sectionHeading: "ड्रग लाइसेंस प्रकटीकरण",
    viewDetails: "पूरा लाइसेंस विवरण",
    licenceNumber: "ड्रग लाइसेंस संख्या",
    licenceType: "लाइसेंस प्रकार / फ़ॉर्म",
    holderName: "लाइसेंस धारक का पूरा नाम",
    issuingAuthority: "जारी करने वाला प्राधिकरण",
    validity: "वैधता अवधि",
    validFrom: "वैध तिथि से",
    validUntil: "वैध तिथि तक",
    status: "स्थिति",
    statusActive: "सक्रिय",
    statusExpired: "समाप्त",
    statusSuspended: "निलंबित",
    statusUnspecified: "अनिर्दिष्ट",
    emptyTitle: "कोई ड्रग लाइसेंस अभिलेख प्रकाशित नहीं है",
    emptyBody:
      "ड्रग लाइसेंस संख्या और लाइसेंस धारक का विवरण अभी जोड़ा नहीं गया है।",
  },
  pharmacist: {
    pageTitle: "पंजीकृत फार्मासिस्ट",
    pageDescription:
      "लाइसेंस प्राप्त परिसर की देखरेख करने वाले नियुक्त पंजीकृत फार्मासिस्ट का विवरण, पंजीकरण संख्या और छायाचित्र।",
    sectionHeading: "नियुक्त पंजीकृत फार्मासिस्ट",
    viewDetails: "पूरा फार्मासिस्ट प्रोफ़ाइल",
    fullName: "पूरा नाम",
    designationInCharge: "प्रभारी पंजीकृत फार्मासिस्ट",
    registrationNumber: "पंजीकरण संख्या",
    councilName: "राज्य फ़ार्मेसी परिषद",
    qualification: "योग्यता",
    appointedDate: "नियुक्ति तिथि",
    photoLabel: "फार्मासिस्ट का छायाचित्र",
    photoMissing: "छायाचित्र अपलोड नहीं है",
    emptyTitle: "कोई पंजीकृत फार्मासिस्ट प्रोफ़ाइल प्रकाशित नहीं है",
    emptyBody:
      "नियुक्त फार्मासिस्ट का पूरा नाम, पंजीकरण संख्या और छायाचित्र अभी दर्ज नहीं किया गया है।",
  },
  stock: {
    pageTitle: "दवा स्टॉक रजिस्टर",
    pageDescription:
      "आगंतुकों और निरीक्षण अधिकारियों के संदर्भ के लिए सार्वजनिक दवा उपलब्धता रजिस्टर। यह वेबसाइट ऑनलाइन ऑर्डर या भुगतान स्वीकार नहीं करती है।",
    sectionHeading: "दवा स्टॉक",
    summaryTitle: "दवा स्टॉक सारांश",
    viewFullRegister: "पूरा स्टॉक रजिस्टर खोलें",
    viewAllMedicines: "सभी {count} दवाएँ देखें →",
    previousPage: "पिछला",
    nextPage: "अगला",
    weeklyNotice:
      "स्टॉक की जानकारी कम से कम साप्ताहिक रूप से अद्यतन किए जाने हेतु बनाई गई है।",
    hospitalPricingHeading: "अस्पताल / इन-पेशेंट मूल्य प्रकटीकरण",
    hospitalPricingNotice:
      "क्योंकि यह फ़ार्मेसी अस्पताल / इन-पेशेंट फ़ार्मेसी के रूप में कॉन्फ़िगर है, इसलिए अतिरिक्त मूल्य फ़ील्ड (PTR, PTC और MRP संदर्भ) दिखाए जाते हैं।",
    searchLabel: "दवा खोजें",
    searchPlaceholder: "दवा, ब्रांड, जेनेरिक सॉल्ट या निर्माता से खोजें",
    filterLabel: "उपलब्धता",
    filterAll: "सभी स्थितियाँ",
    clearFilters: "फ़िल्टर हटाएँ",
    resultCount: "कुल {total} में से {count} प्रविष्टियाँ दिखाई जा रही हैं",
    tableCaption: "नवीनतम अद्यतन तिथि सहित सार्वजनिक दवा स्टॉक रजिस्टर।",
    colMedicine: "दवा",
    colBrand: "ब्रांड",
    colGeneric: "जेनेरिक / सॉल्ट",
    colManufacturer: "निर्माता",
    colAvailability: "उपलब्धता",
    colUpdated: "अद्यतन",
    colPtr: "PTR (खरीद मूल्य)",
    colPtc: "PTC (लिया गया मूल्य)",
    colMrp: "MRP संदर्भ",
    statusInStock: "उपलब्ध",
    statusLimited: "सीमित",
    statusOutOfStock: "अनुपलब्ध",
    statusUnspecified: "निर्दिष्ट नहीं",
    emptyTitle: "अभी कोई दवा स्टॉक प्रकाशित नहीं है",
    emptyBody:
      "अधिकृत फ़ार्मेसी स्टाफ द्वारा प्रकाशित किए जाने के बाद दवा उपलब्धता प्रविष्टियाँ यहाँ दिखाई देंगी।",
    noMatchesTitle: "कोई मेल खाने वाली दवा नहीं मिली",
    noMatchesBody:
      "कृपया अपनी खोज साफ़ करें या कोई अन्य उपलब्धता फ़िल्टर चुनें।",
    noOnlineOrderingNote:
      "केवल जानकारी के लिए — इस वेबसाइट पर ऑनलाइन ऑर्डर, बुकिंग या भुगतान की सुविधा नहीं है।",
    recordsCount: "{count} प्रकाशित प्रविष्टियाँ",
  },
  contact: {
    pageTitle: "संपर्क और लाइसेंस प्राप्त परिसर",
    pageDescription:
      "लाइसेंस प्राप्त परिसर का पूरा पता, उपलब्ध फ़ार्मेसी संपर्क विवरण और सार्वजनिक पहुँच के लिए काउंटर QR कोड।",
    sectionHeading: "परिसर का पता और संपर्क",
    viewDetails: "पता और QR कोड देखें",
    addressLabel: "लाइसेंस प्राप्त परिसर का पता",
    phoneLabel: "फ़ोन",
    emailLabel: "ईमेल",
    hoursLabel: "संचालन समय",
    emptyTitle: "परिसर संपर्क विवरण अभी प्रकाशित नहीं हैं",
    emptyBody:
      "लाइसेंस प्राप्त परिसर का पूरा पता, फ़ोन नंबर, ईमेल और समय अभी दर्ज नहीं किया गया है।",
    qrHeading: "काउंटर QR कोड",
    qrDescription:
      "इस QR कोड को फ़ार्मेसी काउंटर पर प्रदर्शित करें ताकि आगंतुक अपने फ़ोन पर सीधे सार्वजनिक प्रकटीकरण वेबसाइट खोल सकें।",
    qrUrlLabel: "सार्वजनिक वेबसाइट URL",
    qrAlt: "इस फ़ार्मेसी की सार्वजनिक प्रकटीकरण वेबसाइट से जुड़ने वाला QR कोड",
    qrUnavailable: "इस URL के लिए QR कोड तैयार नहीं किया जा सका।",
    printStandee: "QR स्टैंडी प्रिंट करें",
    downloadStandee: "स्टैंडी PNG डाउनलोड करें",
    preparingPng: "PNG तैयार हो रही है…",
    scanHeadline: "फ़ार्मेसी की जानकारी देखने के लिए स्कैन करें",
    illustrativeNote: "यह उदाहरण है। फ़ार्मेसी प्रमाणपत्र की पुष्टि जारी करने वाले प्राधिकरण से करें।",
    qrStandeeNote: "फ़ार्मेसी की जानकारी और दवाओं की उपलब्धता देखें।",
  },
  overview: {
    pageTitle: "सार्वजनिक फ़ार्मेसी प्रकटीकरण",
    pageDescription:
      "ड्रग लाइसेंस अभिलेख, नियुक्त फार्मासिस्ट विवरण, दवा स्टॉक अद्यतन और लाइसेंस प्राप्त परिसर जानकारी तक सीधी सार्वजनिक पहुँच।",
    summaryLabel: "सार्वजनिक सूचना रजिस्टर",
    disclosureBanner:
      "इस वेबसाइट पर किसी भी प्रकटीकरण अभिलेख को देखने के लिए ग्राहक खाता या लॉगिन आवश्यक नहीं है।",
    quickJumpLabel: "आवश्यक प्रकटीकरणों के सीधे लिंक",
    identifierHint:
      "आधिकारिक नाम, लाइसेंस संख्या, पंजीकरण संख्या और दवा पहचानकर्ता ठीक वैसे ही दिखाए जाते हैं जैसे वे दर्ज हैं।",
    stockPreviewEmpty:
      "वर्तमान में कोई स्टॉक प्रविष्टि प्रकाशित नहीं है। लाइव अभिलेख सक्षम होने पर पूरा स्टॉक रजिस्टर देखें।",
    stockPreviewNote:
      "यहाँ सारांश पूर्वावलोकन दिखाया जा रहा है। सभी प्रकाशित प्रविष्टियाँ खोजने के लिए पूरा स्टॉक रजिस्टर खोलें।",
    disclosureNote:
      "प्रकटीकरण फ़ील्ड फ़ार्मेसी की सार्वजनिक सूचना संरचना का पालन करते हैं। आधिकारिक सत्यापन लाइसेंसिंग प्राधिकरण के अधीन है।",
  },
  languageModalNote: {
    heading: "बहुभाषी सहायता",
    body: "वर्तमान में अंग्रेज़ी और हिन्दी सक्रिय हैं। यह भाषा संरचना सभी 22 आठवीं अनुसूची भाषाओं और भोजपुरी को सही लिपि तथा RTL समर्थन के साथ जोड़ने के लिए तैयार है।",
  },
};

