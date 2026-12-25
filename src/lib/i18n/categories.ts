import type { ActiveLocaleCode } from "@/types/i18n";

const defaultCategoryNames: Record<string, Record<ActiveLocaleCode, string>> = {
  "cat-tablets": { en: "Tablets", hi: "गोलियाँ" },
  "cat-capsules": { en: "Capsules", hi: "कैप्सूल" },
  "cat-syrups": { en: "Syrups", hi: "सिरप" },
  "cat-injections": { en: "Injections", hi: "इंजेक्शन" },
  "cat-ointments": { en: "Ointments", hi: "मलहम" },
  "cat-eyedrops": { en: "Eye Drops", hi: "आई ड्रॉप" },
  "cat-devices": { en: "Medical Devices", hi: "चिकित्सा उपकरण" },
  "cat-firstaid": { en: "First Aid", hi: "प्राथमिक उपचार" },
  "cat-essentials": { en: "Healthcare Essentials", hi: "स्वास्थ्य संबंधी आवश्यक वस्तुएँ" },
};

const defaultCategoryDescriptions: Record<string, Record<ActiveLocaleCode, string>> = {
  "cat-tablets": { en: "Oral solid tablet formulations", hi: "मुँह से ली जाने वाली ठोस गोली दवाएँ" },
  "cat-capsules": { en: "Hard and soft gelatin capsules", hi: "हार्ड और सॉफ्ट जिलेटिन कैप्सूल" },
  "cat-syrups": { en: "Oral liquids and suspensions", hi: "मुँह से ली जाने वाली तरल दवाएँ और सस्पेंशन" },
  "cat-injections": { en: "Sterile vials, ampoules and injectables", hi: "स्टेराइल वायल, एम्प्यूल और इंजेक्शन" },
  "cat-ointments": { en: "Topical creams, gels and ointments", hi: "त्वचा पर लगाने वाली क्रीम, जेल और मलहम" },
  "cat-eyedrops": { en: "Ophthalmic drops and lubricants", hi: "आँखों की दवा और लुब्रिकेंट" },
  "cat-devices": { en: "Monitors, thermometers and diagnostic supplies", hi: "मॉनिटर, थर्मामीटर और जाँच सामग्री" },
  "cat-firstaid": { en: "Bandages, antiseptics and wound care", hi: "पट्टी, एंटीसेप्टिक और घाव की देखभाल" },
  "cat-essentials": { en: "ORS, nutrition and daily wellness essentials", hi: "ORS, पोषण और रोज़मर्रा के स्वास्थ्य उत्पाद" },
};

export function localizedCategoryName(
  id: string,
  name: string,
  locale: ActiveLocaleCode,
): string {
  return defaultCategoryNames[id]?.[locale] ?? name;
}

export function localizedCategoryDescription(
  id: string,
  description: string,
  locale: ActiveLocaleCode,
): string {
  return defaultCategoryDescriptions[id]?.[locale] ?? description;
}
