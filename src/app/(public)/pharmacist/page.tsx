import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { LivePharmacistPage } from "@/components/public/live-public-detail-pages";

export const metadata: Metadata = {
  title: "Registered Pharmacist",
  description: "Appointed registered pharmacist profile and registration number.",
};

export default function PharmacistPage() {
  return (
    <PageContainer size="wide" className="py-8 sm:py-10">
      <LivePharmacistPage />
    </PageContainer>
  );
}
