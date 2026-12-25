import {
  Activity,
  Building2,
  CalendarClock,
  FileCheck2,
  FolderTree,
  Globe,
  LayoutDashboard,
  Package,
  QrCode,
  Settings,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CrmLabels } from "@/lib/i18n/crm-labels";

export interface AdminNavEntry {
  key: keyof CrmLabels["nav"];
  href: string;
  icon: LucideIcon;
  match?: "exact" | "prefix";
}

export interface AdminNavGroup {
  groupKey: keyof CrmLabels["groups"];
  items: AdminNavEntry[];
}

export const adminNavConfig: AdminNavGroup[] = [
  {
    groupKey: "overview",
    items: [
      { key: "overview", href: "/admin", icon: LayoutDashboard, match: "exact" },
    ],
  },
  {
    groupKey: "catalog",
    items: [
      { key: "inventory", href: "/admin/inventory", icon: Package, match: "prefix" },
      { key: "categories", href: "/admin/categories", icon: FolderTree, match: "prefix" },
      { key: "stockUpdates", href: "/admin/stock-updates", icon: CalendarClock, match: "prefix" },
    ],
  },
  {
    groupKey: "disclosure",
    items: [
      { key: "pharmacyProfile", href: "/admin/pharmacy-profile", icon: Building2, match: "prefix" },
      { key: "licence", href: "/admin/licence", icon: FileCheck2, match: "prefix" },
      { key: "pharmacist", href: "/admin/pharmacist", icon: UserRound, match: "prefix" },
      { key: "website", href: "/admin/website", icon: Globe, match: "prefix" },
      { key: "qrCode", href: "/admin/qr-code", icon: QrCode, match: "prefix" },
    ],
  },
  {
    groupKey: "system",
    items: [
      { key: "activity", href: "/admin/activity", icon: Activity, match: "prefix" },
      { key: "settings", href: "/admin/settings", icon: Settings, match: "prefix" },
    ],
  },
];
