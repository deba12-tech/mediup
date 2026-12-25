import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { LiveStockRegister } from "@/components/public/live-stock-register";

export const metadata: Metadata = {
  title: "Medicine Stock Register",
  description: "Searchable public medicine stock availability register.",
};

export default function StockPage() {
  return (
    <PageContainer size="wide" className="py-8 sm:py-10">
      <LiveStockRegister />
    </PageContainer>
  );
}
