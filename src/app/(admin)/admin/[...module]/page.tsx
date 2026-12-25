import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AdminWorkspace } from "@/components/crm/admin-workspace";

export const metadata: Metadata = {
  title: { absolute: "CityCare CRM" },
};

const modules = new Set(["inventory", "inventory/new", "categories", "pharmacy-profile", "licence", "pharmacist", "website", "stock-updates", "qr-code", "activity", "settings"]);
export default async function AdminModulePage({ params }: { params: Promise<{ module: string[] }> }) {
  const { module } = await params;
  const key = module.join("/");
  if (!modules.has(key)) notFound();
  return <AdminWorkspace module={key} />;
}
