import type { Metadata } from "next";
import { AdminLoginPage as AdminLoginPanel } from "@/components/auth/admin-login-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "CRM Demo Sign In",
  description: `Private pharmacy CRM sign-in for ${siteConfig.name}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return <AdminLoginPanel />;
}
