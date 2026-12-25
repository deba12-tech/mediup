import type { NavItem } from "@/types/layout";
import type { PublicDictionary } from "@/types/i18n";
import { siteConfig } from "./site";

export interface LocalizedNavItem {
  key: keyof Pick<
    PublicDictionary["nav"],
    "home" | "stock" | "licence" | "pharmacist" | "contact"
  >;
  href: string;
  match: "exact" | "prefix";
}

/**
 * Disclosure-focused navigation shared by header and footer (Server-safe, icon-free).
 */
export const publicDisclosureNav: LocalizedNavItem[] = [
  { key: "home", href: siteConfig.routes.home, match: "exact" },
  { key: "stock", href: siteConfig.routes.stock, match: "prefix" },
  { key: "licence", href: siteConfig.routes.licence, match: "prefix" },
  { key: "pharmacist", href: siteConfig.routes.pharmacist, match: "prefix" },
  { key: "contact", href: siteConfig.routes.contact, match: "prefix" },
];

/**
 * Default English navigation items kept for non-localized contexts.
 */
export const publicNavItems: NavItem[] = [
  { label: "Home", href: siteConfig.routes.home, match: "exact" },
  { label: "Medicine Stock", href: siteConfig.routes.stock, match: "prefix" },
  { label: "Drug Licence", href: siteConfig.routes.licence, match: "prefix" },
  {
    label: "Registered Pharmacist",
    href: siteConfig.routes.pharmacist,
    match: "prefix",
  },
  {
    label: "Contact / Location",
    href: siteConfig.routes.contact,
    match: "prefix",
  },
];
