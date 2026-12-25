import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  badge?: string;
  disabled?: boolean;
  external?: boolean;
  match?: "exact" | "prefix";
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

