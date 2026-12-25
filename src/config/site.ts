export const siteConfig = {
  name: "CityCare Pharmacy",
  shortName: "CityCare",
  tagline: "Public Pharmacy Disclosure",
  description:
    "Public information and disclosure website for CityCare Pharmacy, providing drug licence details, appointed pharmacist information, medicine stock updates, and licensed premises details.",
  primaryColor: "#2858E8",
  copyrightYear: 2026,
  routes: {
    home: "/",
    stock: "/stock",
    licence: "/licence",
    pharmacist: "/pharmacist",
    contact: "/contact",
    adminLogin: "/admin/login",
    adminDashboard: "/admin",
  },
} as const;

export type SiteConfig = typeof siteConfig;
