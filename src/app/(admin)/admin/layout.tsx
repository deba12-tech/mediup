import type { Metadata } from "next";
import { CrmShell } from "@/components/crm/crm-shell";

export const metadata: Metadata = {
  title: {
    default: "CRM Overview",
    template: "%s | CityCare CRM",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CrmShell>{children}</CrmShell>;
}

